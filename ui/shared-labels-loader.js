// Localize the pinned argo-ui components without changing package files or their callback values.
module.exports = function (source) {
    // A scrollable 60px nav bar is too narrow to be Popper's positioning boundary.
    // Only the nav icons have text-only tooltips. Keep other popovers interactive.
    if (/[\\/]nav-bar[\\/]nav-bar\.tsx$/.test(this.resourcePath)) {
        const anchor = '<Tooltip content={item.title}';
        if (!source.includes(anchor)) {
            throw new Error('Review the argo-ui navigation tooltip integration after updating argo-ui.');
        }
        return source.replace(anchor, anchor + " boundary='viewport' flip={false} interactive={false}");
    }
    const labels = ['OK', 'Cancel', 'No results', 'Failed to load data, please', 'try again', 'Unable to load data'];
    let result = source;
    for (const label of labels) {
        result = result.split('>' + label + '<').join(">{tr('" + label + "')}<");
    }
    result = result.replace('>Failed to load data, please <', ">{tr('Failed to load data, please')} <");
    return result === source ? source : "import {tr} from 'workflow-i18n';\n" + result;
};
