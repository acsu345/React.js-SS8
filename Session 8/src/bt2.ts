function checkValue<T>(value: T) {
    if (typeof value === "boolean") {
        if (value) {
            console.log("Xin chào");
        } else {
            console.log("Tạm biệt");
        }
    } else {
        console.log("Không phải kiểu boolean");
    }
}
checkValue<boolean>(true);
checkValue<boolean>(false);

