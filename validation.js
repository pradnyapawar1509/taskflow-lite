export function validateTaskInput(text) {
    if (!text.trim()) {
        alert("Task cannot be empty!");
        return false;
    }
    if (text.length > 100) {
        alert("Max 100 characters allowed!");
        return false;
    }
    return true;
}