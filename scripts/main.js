Events.on(ContentInitEvent, function () {
    var blocks = Vars.content.blocks();
    for (var i = 0; i < blocks.size; i++) {
        var block = blocks.get(i);
        if (block.buildVisibility != BuildVisibility.hidden || block.requirements.length > 0) {
            if (block.buildTime > 0.001) block.buildTime = 0.001;
        }
    }
});
