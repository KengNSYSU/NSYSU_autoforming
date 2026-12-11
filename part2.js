// 學習成效（有些課程內容會不一樣，貼上後得手動debug）

// 共通
document.querySelector('input[data-name="selectItemAns_1"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemAns_2"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemAns_3"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_4"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_5"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_6"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_7"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_8"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_9"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_10"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_11"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemMULT_Ans_25"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemMULT_Ans_26"][value="23"]')?.click();
document.querySelector('input[data-name="selectItemMULT_Ans_27"][value="33"]')?.click();
document.querySelector('input[data-name="selectItemAns_40"][value="53"]')?.click();
document.querySelector('input[data-name="selectItemMULT_Ans_41"][value="60"]')?.click();
document.querySelector('input[data-name="selectItemAns_42"][value="1"]')?.click();

//以下為英文授課用的
document.querySelector('input[data-name="selectItemAns_31"][value="50"]')?.click();
document.querySelector('input[data-name="selectItemAns_32"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemAns_33"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemAns_34"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemAns_35"][value="45"]')?.click();
document.querySelector('input[data-name="selectItemAns_36"][value="45"]')?.click();
document.querySelector('input[data-name="selectItemAns_37"][value="45"]')?.click();
document.querySelector('input[data-name="selectItemAns_38"][value="45"]')?.click();
document.querySelector('input[data-name="selectItemAns_39"][value="47"]')?.click();

//繳交按鈕

setTimeout(() => {
    document.querySelector('input[type="submit"][value="送出"]')?.click();
}, 500);