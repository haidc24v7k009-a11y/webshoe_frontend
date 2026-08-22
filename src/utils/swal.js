import Swal from "sweetalert2";

export const swalSuccess = (text) => {
    return Swal.fire({
        icon: "success",
        title: "Success",
        text,
        timer: 1500,
        showConfirmButton: false
    });
};

export const swalError = (text) => {
    return Swal.fire({
        icon: "error",
        title: "Error",
        text
    });
};

export const swalConfirm = (text) => {
    return Swal.fire({
        title: "Are you sure?",
        text,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc3545",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes",
        cancelButtonText: "Cancel"
    });
};