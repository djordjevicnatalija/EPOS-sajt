const showMoreBtn = document.getElementById("show-more-btn");

  showMoreBtn.addEventListener("click", function () {
    const hiddenReviews = document.querySelectorAll(".review.hidden");
    const extraReviews = document.querySelectorAll(".review.extra");

    
    if (this.innerText === "Prikaži još") {
      let count = 0;
      hiddenReviews.forEach((review) => {
        if (count < 3) {
          review.classList.remove("hidden");
          review.classList.add("extra");
          count++;
        }
      });

    
      this.innerText = "Prikaži manje";
    } else {
      
      extraReviews.forEach((review) => {
        review.classList.add("hidden");
        review.classList.remove("extra");
      });

      this.innerText = "Prikaži još";
    }
  });




  document.getElementById("review-form").addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const rating = document.getElementById("rating").value;
    const reviewText = document.getElementById("review").value;

    const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

    const newReview = document.createElement("div");
    newReview.classList.add("review");
    newReview.innerHTML = `
      <p><strong>${name}</strong> - ${stars}</p>
      <p>${reviewText}</p>
    `;

    const container = document.querySelector(".reviews");
    container.insertBefore(newReview, showMoreBtn);

    this.reset();
  });


