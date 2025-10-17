// Get Element
var siteName = document.getElementById("sitename");
var siteUrl = document.getElementById("siteurl");
var elment = document.getElementById("table");
var errorMsg = document.getElementById("errorMsg");

// Dialog Modal
var dialog = document.getElementById("open-dialog");
var dialogModal = document.getElementById("dialog");
function showModel() {
  dialogModal.classList.replace("d-none", "d-block");
}
// Clos Button
var close = document.getElementById("close");
function closeModal() {
  dialogModal.classList.replace("d-block", "d-none");
}
var siteinfo = [];
// Save Data To locla Storage
if (localStorage.getItem("Sites")) {
  siteinfo = JSON.parse(localStorage.getItem("Sites"));
  displayData();
}
// Function For Validition
function isValidURL(value) {
  try {
    const u = new URL(value);
    return ["http:", "https:"].includes(u.protocol);
  } catch (e) {
    return false;
  }
}
// Function for Add User Information
function addInfo() {
  if (!isValidURL(siteUrl.value.trim())) {
    errorMsg.textContent = `" Please inter the right url ==> example (https://...) "`;
    errorMsg.style.color = "red";
    showModel();
    return;
  } else {
    errorMsg.textContent = "";
  }

  var product = {
    nameSite: siteName.value,
    urlSite: siteUrl.value,
  };

  siteinfo.push(product);
  localStorage.setItem("Sites", JSON.stringify(siteinfo));
  displayData();
  resetAllData();
}
// Function Display Data in Page
function displayData() {
  var cartona = ``;
  for (i = 0; i < siteinfo.length; i++) {
    cartona += `
        <table class="mx-auto bg-white w-100 mt-3 mb-5 ">
          <thead class="text-center">
            <th>Index</th>
            <th>Website Name</th>
            <th>Visit</th>
            <th>Delete</th>
          </thead>
          <tbody class="text-center">
            <tr>
              <th>${[i + 1]}</th>
              <td>${siteinfo[i].nameSite}</td>
              <td><a target="_blank" class="btn btn-success" href="${
                siteinfo[i].urlSite
              }">Visit</a></td>
              <td><button onclick="deletSite(${i})" class="btn btn-danger">Delete</button></td>
            </tr>
          </tbody>
        </table>
        `;
  }
  elment.innerHTML = cartona;
}
// Fumction Reset Data when the clients enter submit to rewrite sites again
function resetAllData() {
  siteName.value = "";
  siteUrl.value = "";
}
// Function For Delete Item
function deletSite(index) {
  siteinfo.splice(index, 1);
  localStorage.setItem("Sites", JSON.stringify(siteinfo));
  displayData();
}
