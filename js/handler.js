document
  .getElementById("btn-update-title")
  .addEventListener("click", function () {
    const pageTitleEle = document.getElementById("page-title");
    pageTitleEle.innerText = "Update Page Title Text";
  });

document.getElementById("btn-login").addEventListener("click", function () {
  const userInfoEle = document.getElementById("user-info");
  userInfoEle.innerText = "User Log in successfully";
});
