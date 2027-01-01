
const SUPABASE_URL = "https://chpvmcdmlmdhahpjpqtj.supabase.co";

// Copy your existing publishable key from script.js
const SUPABASE_KEY = "sb_publishable_I2RtUEmKek0XEWH2euBmHg_Vxbj5_vO";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const resetForm = document.getElementById("reset-form");
const newPassword = document.getElementById("new-password");
const resetMessage = document.getElementById("reset-message");
const resetSubmit = document.getElementById("reset-submit");

resetForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    resetSubmit.disabled = true;
    resetSubmit.textContent = "Updating...";

    const { error } = await supabaseClient.auth.updateUser({
        password: newPassword.value
    });

    if (error) {
        resetMessage.textContent = error.message;
    } else {
        resetMessage.textContent = "Password updated successfully!";
        resetForm.reset();
    }

    resetSubmit.disabled = false;
    resetSubmit.textContent = "Update Password";
});
