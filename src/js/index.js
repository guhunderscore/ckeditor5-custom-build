import CustomEditor from '/src/js/ckeditor5-custom';
import '/src/css/ckeditor.css';

CustomEditor
  .create(document.querySelector('#editor'))
  .then(editor => {
    console.log('Editor is ready', editor);
    window.editor = editor; // Untuk akses debug di console
  })
  .catch(error => {
    console.error('There was a problem initializing the editor', error);
  });