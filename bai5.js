let phoneBooks = [];

function addContact(name, phoneNumber, email) {
  const contact = {
    name: name,
    phoneNumber: phoneNumber,
    email: email
  };
  phoneBooks.push(contact);
}

function displayContact() {
  console.log("Danh bạ điện thoại:");
  if (phoneBooks.length === 0) {
    console.log("Danh bạ đang trống.");
  } else {
    phoneBooks.forEach((contact, index) => {
      console.log(`Liên hệ #${index + 1}:`);
      console.log(`Tên: ${contact.name}`);
      console.log(`SĐT: ${contact.phoneNumber}`);
      console.log(`Email: ${contact.email}`);
      console.log("-----------------------");
    });
  }
}
addContact("Đỗ Tiến Đạt", "0338281662", "tiendat@gmail.com");
addContact("Đỗ Cẩm Tú", "0377443142", "dotu@gmail.com");

displayContact();