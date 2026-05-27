import Swal from "sweetalert2";

export const showSuccess = (message, callback = null) => {
  Swal.fire({
    icon: "success",
    title: "Success",
    text: message,
  }).then(() => {
    if (callback) callback();
  });
};

export const showError = (message) => {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: message,
  });
};