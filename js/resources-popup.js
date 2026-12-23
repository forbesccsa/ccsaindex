const fraudPopup = document.getElementById('fraudPopup');
fraudPopup.showModal();
document.getElementById('fraudPopupClose').addEventListener('click', () => fraudPopup.close());
document.getElementById('fraudPopupDismiss').addEventListener('click', () => fraudPopup.close());
fraudPopup.addEventListener('click', event => {
  if (event.target === fraudPopup) fraudPopup.close();
});
