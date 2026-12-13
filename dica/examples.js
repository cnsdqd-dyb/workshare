const examples = [
  ['image', ['jpeg','jpeg','png','jpeg'], 'Add round gold glasses to the rabbit wizard.', 'Compare the shape of the glasses and the texture of the fur around the eyes.'],
  ['video', ['jpeg','png','jpeg','jpeg'], 'Make the cloak red velvet.', 'Each panel shows two frames. Look for the red cloak as the light changes.'],
  ['mesh', ['jpeg','jpeg','png','jpeg'], 'Replace the crystal with a round orb.', 'Compare the geometry of the staff, the hat and the cloak against the uncached reference.']
];
const choices = document.querySelectorAll('.switch button');
const samples = document.querySelectorAll('.samples img');
choices.forEach((button, index) => {
  button.addEventListener('click', () => {
    const [prefix, types, instruction, detail] = examples[index];
    choices.forEach(b => b.setAttribute('aria-pressed', b === button));
    document.querySelector('#prompt').textContent = '“' + instruction + '”';
    document.querySelector('.lab .detail').textContent = detail;
    samples.forEach((img, i) => {
      img.src = prefix + '-' + ['source','cache','dica','dense'][i] + '.' + types[i];
      img.alt = button.textContent + ' · ' + img.nextElementSibling.textContent;
    });
  });
});
const video = document.querySelector('video');
document.querySelectorAll('[data-start]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const seek = () => { video.currentTime = Number(link.dataset.start); };
    if (video.readyState >= 1) seek();
    else video.addEventListener('loadedmetadata', seek, {once: true});
    video.play().catch(() => video.focus());
  });
});
