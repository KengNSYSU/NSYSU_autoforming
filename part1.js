// 教學意見調查

// 共通
document.querySelector('input[data-name="selectItemANS_1"][value="1"]')?.click();
document.querySelector('input[data-name="selectItemANS_2"][value="8"]')?.click();
document.querySelector('input[data-name="selectItemANS_3"][value="36"]')?.click();
document.querySelector('input[data-name="selectItemANS_4"][value="36"]')?.click();
document.querySelector('input[data-name="selectItemANS_5"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_6"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_7"][value="19"]')?.click();
document.querySelector('input[data-name="selectItemANS_8"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_9"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_10"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_11"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_12"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_13"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_14"][value="20"]')?.click();
document.querySelector('input[data-name="selectItemANS_16"][value="25"]')?.click();
document.querySelector('input[data-name="selectItemANS_17"][value="30"]')?.click();
document.querySelector('input[data-name="selectItemANS_18"][value="39"]')?.click();
document.querySelector('input[data-name="selectItemMULT_ANS_19"][value="45"]')?.click();
document.querySelector('input[data-name="selectItemANS_23"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_24"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_26"][value="52"]')?.click();
document.querySelector('input[data-name="selectItemANS_28"][value="64"]')?.click();


//以下為英文授課用的（可不刪除，畢竟這個botton本身就不存在，所以也點不到）
document.querySelector('input[data-name="selectItemANS_32"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_33"][value="54"]')?.click();
document.querySelector('input[data-name="selectItemANS_34"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_35"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_36"][value="13"]')?.click();
document.querySelector('input[data-name="selectItemANS_37"][value="13"]')?.click();

//繳交按鈕

setTimeout(() => {
    document.querySelector('input[type="submit"][value="送出"]')?.click();
}, 500);