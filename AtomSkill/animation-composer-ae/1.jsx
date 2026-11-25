// Returns the Animation Composer for After Effects public API reference shipped with the installed plugin
// (MisterHorseAnimationComposer.docsPath).
(function () {
    // Which app this runs in. BridgeTalk names it, but may be missing from Premiere Pro's ExtendScript; then the project
    // object tells the apps apart: only Premiere's has activeSequence, only After Effects' has activeItem (both are null,
    // not undefined, when nothing is open).
    function getHostApp() {
        if (typeof BridgeTalk !== "undefined" && BridgeTalk.appName) return BridgeTalk.appName;
        var project = typeof app !== "undefined" ? app.project : null;
        if (project && typeof project.activeSequence !== "undefined") return "premierepro";
        if (project && typeof project.activeItem !== "undefined") return "aftereffects";
        return "an unknown app";
    }

    // Animation Composer for Premiere has an object with the same name but a different API (animation-composer-premiere)
    var hostApp = getHostApp();
    if (hostApp !== "aftereffects")
        return "ERROR: This skill is for After Effects, but it runs in " + hostApp +
               ". In Premiere Pro, use the animation-composer-premiere skill.";
    if (typeof MisterHorseAnimationComposer === "undefined")
        return "ERROR: Animation Composer is not running in After Effects (MisterHorseAnimationComposer is undefined).";
    if (!MisterHorseAnimationComposer.docsPath)
        return "ERROR: MisterHorseAnimationComposer.docsPath is missing. This Animation Composer version is too old, " +
               "ask the user to update it.";

    var file = new File(MisterHorseAnimationComposer.docsPath);
    if (!file.exists)
        return "ERROR: API docs not found at " + MisterHorseAnimationComposer.docsPath +
               ". Ask the user to reinstall Animation Composer.";

    file.encoding = "UTF-8";
    if (!file.open("r"))
        return "ERROR: cannot open " + MisterHorseAnimationComposer.docsPath + ": " + file.error;
    var text = file.read();
    file.close();
    return text;
})();
