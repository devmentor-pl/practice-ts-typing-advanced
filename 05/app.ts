
const form = document.getElementById('review-form') as HTMLFormElement || null

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Zapobiega przeładowaniu strony

    // Pobieranie danych z formularza
    const commentInput = document.getElementById('comment') as HTMLTextAreaElement
    const comment = commentInput.value

    const ratingSelect = document.getElementById('rating') as HTMLSelectElement

    const rating = ratingSelect.value

    // Walidacja (opcjonalna)
    if (!comment || !rating) {
      alert('Please fill out both the comment and rating fields.');
      return;
    }

    // Tworzenie nowego elementu recenzji
    const reviewDiv = document.createElement('div');
    reviewDiv.classList.add('review');

    const ratingParagraph = document.createElement('p');
    ratingParagraph.classList.add('rating');
    ratingParagraph.textContent = `Rating: ${rating} / 5`;

    const commentParagraph = document.createElement('p');
    commentParagraph.textContent = comment;

    reviewDiv.appendChild(ratingParagraph);
    reviewDiv.appendChild(commentParagraph);

    // Dodawanie recenzji na stronę
    const reviewsContainer = document.getElementById('reviews') as HTMLElement
    if (reviewsContainer) {
        reviewsContainer.appendChild(reviewDiv);
      }
    // Czyszczenie formularza
    const reviewsForm = document.getElementById('review-form') as HTMLFormElement
    if (reviewsForm) {
   reviewsForm.reset();
}
  });