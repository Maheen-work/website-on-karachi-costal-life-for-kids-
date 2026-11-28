const form = document.getElementById("review-form");
const feedback = document.getElementById("feedback");
const success = document.getElementById("review-success");

form.addEventListener("submit",function(event)
{
    event.preventDefault();

    const message = feedback.value.trim();

    if(message === "")
    {
        alert("Please enter your feedback first.");
    }
    else
    {
        success.textContent = "Thank you for your feedback!";
        success.style.display = "block";
        form.reset();
    }
});
