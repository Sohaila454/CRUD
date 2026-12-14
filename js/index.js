var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productDesc = document.getElementById("productDesc");
var productImage = document.getElementById("productImage");
var selectedImage = document.getElementById("selectedimage");
var btnadd = document.getElementById("btn-add");
var btnupdate = document.getElementById("btnupdate");
var temp;
var invalidMessageName = document.getElementById("validationName");
var invalidMessagePrice = document.getElementById("validationPrice");
var invalidMessageCategory = document.getElementById("validationCategory");
var invalidMessageDesc = document.getElementById("validationDesc");
var products = [];

var regex = {
  productName: {
    id: "productName",
    cond: /^[A-Z][a-z0-9]{2,10}$/,
    message:
      "Name must start with a capital letter and contain 3 to 11 characters.",
    valid: false,
  },
  productPrice: {
    id: "productPrice",
    cond: /^([1-9][0-9]{3}|10000)$/,
    message: "Price must be between 1000 and 10000.",
    valid: false,
  },
  productCategory: {
    id: "productCategory",
    cond: /^(tv|mobile|laptop|smartwatch)$/i,
    message:
      "Please select a valid category: TV, Mobile, Laptop, or Smartwatch.",
    valid: false,
  },
  productDesc: {
    id: "productDesc",
    cond: /^.{5,10}$/,
    message: "Description must contain between 5 and 10 characters.",
    valid: false,
  },
  productImage: {
    valid: false,
  },
};
if (localStorage.getItem("Products") != null) {
  products = JSON.parse(localStorage.getItem("Products"));
  DisplayProduct(products);
}

function addProduct() {
  var product = {
    Id: products.length,
    name: productName.value,
    price: productPrice.value,
    category: productCategory.value,
    desc: productDesc.value,
    image: productImage.files[0]?.name,
  };
  products.push(product);
  storeProduct();
  DisplayProduct(products);
  ClearAfterWriting();
}

function storeProduct() {
  localStorage.setItem("Products", JSON.stringify(products));
}

function DeleteAll() {
  products = [];
  DisplayProduct(products);
  storeProduct();
}

function ClearAfterWriting() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDesc.value = "";
  productImage.value = "";
  productName.classList.remove("is-invalid");
  productPrice.classList.remove("is-invalid");
  productCategory.classList.remove("is-invalid");
  productDesc.classList.remove("is-invalid");
  btnadd.disabled = true;
  regex.productName.valid=false;
  regex.productPrice.valid=false;
  regex.productCategory.valid=false;
  regex.productName.valid=false;
  regex.productImage.valid=false;
}

function DisplayProduct(list) {
  var cartona = "";
  for (var i = 0; i < list.length; i++) {
    if (list[i] == null) {
      continue;
    }
    cartona += `
          <tr class="color-table">
                  <th
                    scope="row"
                    class="fg-white fg-opacity-70 fw-semibold pt-6"
                  >
                   ${i + 1}
                  </th>
                  <td class="w-10">
                    <img
                      src="${list[i]?.image ? `../images/${list[i]?.image}` : "../images/notfound.jfif"}"
                      class="w-100 rounded-3 d-block"
                      alt=""
                    />
                  </td>
                  <td class="fg-white fg-opacity-70 pt-6 fw-semibold text-capitalize">
                    ${list[i]?.newname || list[i]?.name}
                  </td>
                  <td class="pt-6">
                    <span
                      class="bg-success bg-opacity-20 p-3 rounded-5 color-price fw-semibold"
                      >${list[i]?.price}</span
                    >
                  </td>
                  <td class="pt-6">
                    <span
                      class="bg-primary bg-opacity-20 p-3 rounded-5 color-category fw-semibold"
                      >${list[i]?.category}</span
                    >
                  </td>
                  <td class="fg-white fg-opacity-70 pt-6 fw-semibold">
                    ${list[i]?.desc}
                  </td>

                  <td class="fg-white fg-opacity-70 pt-6 fw-semibold">
                    <button
                      class="pen-to-square p-2 rounded-5 text-center border-0"
                    >
                      <i class="fa-solid fa-pen-to-square" onclick="FillForm(${list[i]?.Id})"></i>
                    </button>

                    <button class="trash p-2 rounded-5 text-center border-0" onclick="DeleteProduct(${list[i]?.Id})">
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
          `;
  }
  document.getElementById("table-body").innerHTML = cartona;
}

function DeleteProduct(id) {
  products[id] = null;
  storeProduct();
  DisplayProduct(products);
}
var oldImage
function FillForm(id) {
  temp = id;
  productName.value = products[temp].name;
  productPrice.value = products[temp].price;
  productCategory.value = products[temp].category;
  productDesc.value = products[temp].desc;
  oldImage = products[temp].image;
  btnadd.classList.add("d-none");
  btnupdate.classList.replace("d-none", "d-block");
}

function UpdateProduct() {
  products[temp].name = productName.value;
  products[temp].price = productPrice.value;
  products[temp].category = productCategory.value;
  products[temp].desc = productDesc.value;
  products[temp].image = productImage.files[0]?productImage.files[0]:oldImage;
  DisplayProduct(products);
  storeProduct();
  ClearAfterWriting();
  btnadd.classList.remove("d-none");
  btnupdate.classList.replace("d-block", "d-none");
}

function searchProduct(input) {
  word = input.value.toLowerCase().trim();
  var foundedarray = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i]?.name.toLowerCase().includes(word)) {
      products[i].newname = products[i].name
        .toLowerCase()
        .replace(word, `<span class="fg-primary">${word}</span>`);
      foundedarray.push(products[i]);
    }
  }
  DisplayProduct(foundedarray);
}

function validation(input) {
  if (regex[input.id].cond.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    regex[input.id].valid = true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    regex[input.id].valid = false;
    if (regex[input.id].id == "productName") {
      invalidMessageName.innerHTML = regex.productName.message;
    }
    if (regex[input.id].id == "productPrice") {
      invalidMessagePrice.innerHTML = regex.productPrice.message;
    }
    if (regex[input.id].id == "productCategory") {
      invalidMessageCategory.innerHTML = regex.productCategory.message;
    }
    if (regex[input.id].id == "productDesc") {
      invalidMessageDesc.innerHTML = regex.productDesc.message;
    }
  }

  if (input.value == "") {
    input.classList.remove("is-valid");
    input.classList.remove("is-invalid");
    regex[input.id].valid = false;
  }

  toggle();
}
function toggle() {
  if (
    regex.productName.valid &&
    regex.productPrice.valid &&
    regex.productCategory.valid &&
    regex.productDesc.valid &&
    regex.productImage.valid
  ) {
    btnadd.disabled = false;
  } else {
    btnadd.disabled = true;
  }
}

function validImage(ele) {
  var file = ele.files[0];
  var invalidMessageImage = ele.nextElementSibling;

  if (!file) {
    
    regex.productImage.valid = false;
   
  }
  if (
    file.type == "image/png" ||
    file.type == "image/jpg" ||
    file.type == "image/jpeg"
  ) {
    regex.productImage.valid = true;
    ele.classList.remove("is-invalid");
    ele.classList.add("is-valid");
  } else {
    invalidMessageImage.innerHTML = "type of image must be (png,jpg,jpeg)";
    regex.productImage.valid = false;
    ele.classList.add("is-invalid");
    ele.classList.remove("is-valid");
  }
  toggle()
}
