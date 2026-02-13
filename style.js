var nameInput    = document.getElementById("name");
var emailInput   = document.getElementById("email");
var phoneInput   = document.getElementById("phone");
var addressInput = document.getElementById("address");
var notesInput   = document.getElementById("notes");
var favoriteCheck  = document.getElementById("checkDefault");
var emergencyCheck = document.getElementById("checkChecked");
var groupSelect = document.querySelector(".form-select");
var formBox   = document.getElementById("formContainer");
var formTitle = document.getElementById("formTitle");
var saveBtn   = document.getElementById("saveBtn");
var contactsList = document.getElementById("contactsList");
var emptyState   = document.getElementById("emptyState");
var totalContactsEl     = document.getElementById("totalContacts");
var favoriteContactsEl  = document.getElementById("favoriteContacts");
var emergencyContactsEl = document.getElementById("emergencyContacts");
var contactsCountEl     = document.getElementById("contactsCount");
var searchInput = document.getElementById("searchInput");
var overlay = document.getElementById("overlay");
var updateBtn = document.getElementById("updateBtn");
var favoritesSide = document.getElementById("favoritesSide");
var emergencySide = document.getElementById("emergencySide");
var favEmpty = document.getElementById("favEmpty");
var emgEmpty = document.getElementById("emgEmpty");
var currentIndex = null;
var contactList = [];
if (JSON.parse(localStorage.getItem ('allContacts'))) {
  contactList =JSON.parse(localStorage.getItem('allContacts'));
displayContacts(contactList);
}

function saveContact() {
var contactForm ={
    name: nameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    address: addressInput.value,
    notes: notesInput.value,
favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
    group: groupSelect.value,
};
contactList.push(contactForm);
localStorage.setItem("allContacts", JSON.stringify(contactList));
displayContacts(contactList);
  clearForm();
  closeForm();



}
function clearForm() {
    nameInput.value="";
    emailInput.value="";
    phoneInput.value="";
    addressInput.value="";
    notesInput.value="";
    favoriteCheck.checked = false;
emergencyCheck.checked = false;
    groupSelect.value="";
}

function openForm() {
  formBox.classList.remove("d-none");
  overlay.classList.remove("d-none");
}

function closeForm() {
  formBox.classList.add("d-none");
  overlay.classList.add("d-none");

  saveBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  currentIndex = null;
}
function displayContacts(list) {
if (list.length === 0) {
    emptyState.classList.remove("d-none");
  } else {
    emptyState.classList.add("d-none");
  }
  var blackBox = `<div class="row">`;

  for (var i = 0; i < list.length; i++) {

    blackBox += `
    <div class="col-md-6 col-lg-6">
      <div class="card contact-card shadow-sm p-3 mb-3">

        <div class="d-flex justify-content-between align-items-start">

          <div class="d-flex align-items-center mb-2">
            <img src="images/avatar-3.jpg" class="rounded-circle me-2" width="55">

            <div>
              <h5 class="mb-0">${list[i].name}</h5>
              <small class="text-muted">${list[i].notes}</small>
            </div>
          </div>

          <div class="d-flex gap-2">

            <button class="btn btn-light btn-sm"
  onclick="
    toggleFavorite(${i});
    document.getElementById('favEmpty').innerHTML='${list[i].name}';
  ">
  <i class="bi bi-star ${list[i].favorite ? 'text-warning' : ''}"></i>
</button>

<button class="btn btn-light btn-sm"
  onclick="
    toggleEmergency(${i});
    document.getElementById('emgEmpty').innerHTML='${list[i].name}';
  ">
  <i class="bi bi-heart-pulse ${list[i].emergency ? 'text-danger' : ''}"></i>
</button>


            <button class="btn btn-light btn-sm" onclick="editContact(${i})">
              <i class="bi bi-pencil"></i>
            </button>

            <button class="btn btn-light btn-sm" onclick="deleteContact(${i})">
              <i class="bi bi-trash"></i>
            </button>

          </div>
        </div>

        <p class="mb-1"><i class="bi bi-telephone me-2"></i>${list[i].phone}</p>
        <p class="mb-1"><i class="bi bi-envelope me-2"></i>${list[i].email}</p>
        <p class="mb-2"><i class="bi bi-geo-alt me-2"></i>${list[i].address}</p>

  

      </div>
    </div>
    `;
  }

  blackBox += `</div>`;

  contactsList.innerHTML = blackBox;
}
function deleteContact(index){
contactList.splice(index,1);
localStorage.setItem("allContacts", JSON.stringify(contactList));
displayContacts(contactList);
}

function editContact(index){
openForm();

nameInput.value = contactList[index].name;
emailInput.value = contactList[index].email;
phoneInput.value = contactList[index].phone;
addressInput.value = contactList[index].address;
notesInput.value = contactList[index].notes;
groupSelect.value = contactList[index].group;
favoriteCheck.checked = contactList[index].favorite;
emergencyCheck.checked = contactList[index].emergency;

 currentIndex = index;
 saveBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}
function updateContact(){

  var updatedContact = {
    name: nameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    address: addressInput.value,
    notes: notesInput.value,
    favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
    group: groupSelect.value,
  };

  contactList[currentIndex] = updatedContact;

  localStorage.setItem("allContacts", JSON.stringify(contactList));

  displayContacts(contactList);

  clearForm();
  closeForm();

  saveBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  currentIndex = null;
}

function toggleFavorite(index){
contactList[index].favorite = !contactList[index].favorite;
displayContacts(contactList);
}

function toggleEmergency(index){
contactList[index].emergency = !contactList[index].emergency;
displayContacts(contactList);
}
function searchByProductName(keyword) {
var matchedResults=[];

  for (var i = 0; i < contactList.length; i++){
    
      if (contactList[i].name.toLowerCase().includes(searchInput.value.toLowerCase())) {
       
        

matchedResults.push(contactList[i]);
displayContacts(matchedResults);


      } else {
                console.log("notMatch",contactList[i].name);

      }
    
  }
}
