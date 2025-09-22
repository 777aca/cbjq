function spinaIndex() {
    var canvas;
    var gl;
    var shader;
    var batcher;
    var mvp = new spine.Matrix4()
    var assetManager;
    var skeletonRenderer;

    var lastFrameTime;
    var skeletonObject;
    var mouse;
    var left, right, up, down;

    function init() {
        // Setup canvas and WebGL context. alpha: false is passed to the canvas.getContext() so premultiplied
        // alpha is not used when loading textures (that is handled by PolygonBatcher).
        canvas = document.getElementById("canvas");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        var config = {
            alpha: true
        };
        gl = canvas.getContext("webgl", config) || canvas.getContext("experimental-webgl", config);
        if (!gl) {
            alert("WebGL is unavailable.");
            return;
        }

        // Create a simple shader, mesh, model-view-projection matrix, SkeletonRenderer, and AssetManager.
        shader = spine.Shader.newTwoColoredTextured(gl);
        batcher = new spine.PolygonBatcher(gl);
        mvp.ortho2d(0, 0, canvas.width - 1, canvas.height - 1);
        skeletonRenderer = new spine.SkeletonRenderer(gl);
        assetManager = new spine.AssetManager(gl);

        // Set the embedded data for some asset names. This data will be used instead of downloading the assets.
        //  assetManager.setRawDataURI("3renkv.json", base64Date.json);
        //  assetManager.setRawDataURI("3renkv.atlas", base64Date.atlas);
        //  assetManager.setRawDataURI("3renkv.png", base64Date.img);

        // Tell AssetManager to load the resources for the skeleton: the binary skeleton data file exported from
        // Spine and the texture atlas file, which will also load the texture atlas' PNG file(s).
        assetManager.loadText(fileUrl.json);
        assetManager.loadTextureAtlas(fileUrl.atlas);

        // Keep track of the mouse position. Ola smoothes the movement.
        document.addEventListener("mousemove", function(event) {
            mouse.set({
                x: event.clientX,
                y: event.clientY
            });
        }, false);
        mouse = Ola({
            x: canvas.width / 2,
            y: canvas.height / 2
        }, 10);

        requestAnimationFrame(load); // Wait in the load() function until all resources are loaded.
    }

    function load() {
        // Wait until the AssetManager has loaded all the resources, then load the skeleton(s).js/plug-in/spine/
        if (assetManager.isLoadingComplete()) {
            skeletonObject = loadSkeleton(fileUrl.json, fileUrl.atlas, true);

            // Configure the initial animations.
            var state = skeletonObject.state;
            state.setAnimation(0, "stand", true);
            state.setAnimation(1, "zhayan", true);
            left = state.setAnimation(2, "stand_you", true);
            right = state.setAnimation(3, "stand_zuo", true);
            up = state.setAnimation(4, "stand_shang", true);
            down = state.setAnimation(5, "stand_xia", true);

            // Loading is done, stop calling load() and call render() every frame.
            lastFrameTime = Date.now() / 1000;
            requestAnimationFrame(render);
        } else
            requestAnimationFrame(load); // Keep calling load until the loading is complete.
    }

    function loadSkeleton(skeletonDataPath, atlasPath, premultipliedAlpha) {
        // Load the texture atlas from the AssetManager.
        var atlas = assetManager.get(atlasPath);

        // Create an AtlasAttachmentLoader that creates and configures attachments.
        var atlasLoader = new spine.AtlasAttachmentLoader(atlas);

        // Create a SkeletonBinary instance for parsing the binary skeleton data file.
        var loader = new spine.SkeletonJson(atlasLoader);

        // Set the scale to apply during parsing and parse the file.
        loader.scale = 1;
        var skeletonData = loader.readSkeletonData(assetManager.get(skeletonDataPath));

        // Create a new skeleton and determine its setup pose bounds.
        var skeleton = new spine.Skeleton(skeletonData);
        var bounds = calculateSetupPoseBounds(skeleton);

        // Create an AnimationState for applying and mixing animations.
        var stateData = new spine.AnimationStateData(skeleton.data);
        stateData.defaultMix = 0.25; // Mix between (crossfade) animations over 0.25 seconds.
        var state = new spine.AnimationState(stateData);

        // Pack everything up into an object and return it.
        return {
            skeleton: skeleton,
            state: state,
            bounds: bounds,
            premultipliedAlpha: premultipliedAlpha
        };
    }

    function calculateSetupPoseBounds(skeleton) {
        skeleton.setToSetupPose();
        skeleton.updateWorldTransform();
        var offset = new spine.Vector2();
        var size = new spine.Vector2();
        skeleton.getBounds(offset, size, []);
        return {
            offset: offset,
            size: size
        };
    }

    // Set the TrackEntry alpha for the four direction animations based on the mouse position.
    function calculateBlend(x, y) {
        // First convert X and Y into a number between 0 and 1:
        // 0 is the left/bottom edge of the page.
        // 1 is the right/top edge of the page.
        x = x / canvas.width;
        y = y / canvas.height;
        if (x > 1) x = 1;
        else if (x < 0) x = 0;
        if (y > 1) y = 1;
        else if (y < 0) y = 0;
        // Set the TrackEntry alpha for left/right and up/down based on the middle of the page.
        left.alpha = (Math.max(x, 0.5) - 0.5) * 1;
        right.alpha = (0.5 - Math.min(x, 0.5)) * 1;
        up.alpha = (0.5 - Math.min(y, 0.5)) * 1;
        down.alpha = (Math.max(y, 0.5) - 0.5) * 1;
    }

    function render() {
        // Determine the time since the last frame (delta).
        var now = Date.now() / 1000;
        var delta = now - lastFrameTime;
        lastFrameTime = now;

        // Set the alpha for the direction animations.
        calculateBlend(mouse.x, mouse.y);

        resize(); // Update the MVP matrix to center skeleton and adjust for canvas size changes.

        // Clear the screen with a solid color.
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        // Apply the animation state based on the delta time.
        var skeleton = skeletonObject.skeleton;
        var state = skeletonObject.state;
        var premultipliedAlpha = skeletonObject.premultipliedAlpha;
        state.update(delta);
        state.apply(skeleton);
        skeleton.updateWorldTransform();

        // Bind the shader and give it the texture and model-view-projection matrix.
        shader.bind();
        shader.setUniformi(spine.Shader.SAMPLER, 0);
        shader.setUniform4x4f(spine.Shader.MVP_MATRIX, mvp.values);

        // Start a rendering batch and tell the SkeletonRenderer to render the skeleton.
        batcher.begin(shader);
        skeletonRenderer.premultipliedAlpha = premultipliedAlpha;
        skeletonRenderer.draw(batcher, skeleton);
        batcher.end();

        shader.unbind(); // Done with the shader, so unbind it.

        requestAnimationFrame(render); // Do it all again to render the next frame.
    }

    function resize() {
        var h;
        var h1 = window.innerWidth * (960 / 1920);
        var h2 = window.innerHeight
        if (h1 < h2) {
            h = h2
        } else {
            h = h1
        }
        canvas.width = window.innerWidth;
        canvas.height = h;

        var w = canvas.clientWidth,
            h = canvas.clientHeight;
        if (canvas.width != w || canvas.height != h) {
            canvas.width = w;
            canvas.height = h;
        }

        // Calculations to center the skeleton in the canvas.
        var bounds = skeletonObject.bounds;
        var centerX = bounds.offset.x + bounds.size.x / 2;
        var centerY = bounds.offset.y + bounds.size.y / 2;
        var scaleX = bounds.size.x / canvas.width;
        var scaleY = bounds.size.y / canvas.height;
        var scale = Math.max(scaleX, scaleY) * 0.53;
        if (scale < 1) scale = 1;
        var width = canvas.width * scale;
        var height = canvas.height * scale;

        if (h1 < h2) {
            mvp.ortho2d(centerX - width / 2.4, centerY - height / 4.2, width, height);
        } else {
            mvp.ortho2d(centerX - width / 2.4, centerX - width / 2.7, width, height);
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
    }

    init();
}

spinaIndex();