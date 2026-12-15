// 由 state 產生最終輸出 JSON

function generateOutputJson() {
  return { signableNodes: appState.signableNodes.map(cleanNodeForExport) };
}

function cleanNodeForExport(node) {
  const clone = deepClone(node);
  delete clone._uid;
  delete clone._ui;
  // rejectRule 僅於任一決（completeRule = 0）時有作用，全員決固定輸出 0
  if (clone.completeRuleSetting && clone.completeRuleSetting.completeRule === 1) {
    clone.completeRuleSetting.rejectRule = 0;
  }
  (clone.fieldPermissionSettings || []).forEach((fp) => {
    if (fp.viewPermissionSetting && Object.prototype.hasOwnProperty.call(fp.viewPermissionSetting, 'required')) {
      delete fp.viewPermissionSetting.required;
    }
  });
  return clone;
}
