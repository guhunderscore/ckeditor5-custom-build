// src/ckeditor.js
import { ClassicEditor } from '@ckeditor/ckeditor5-editor-classic';
import { Essentials } from '@ckeditor/ckeditor5-essentials';
import { 
  Bold, 
  Italic, 
  Underline, 
  Strikethrough 
} from '@ckeditor/ckeditor5-basic-styles';
import { 
  FontFamily, 
  FontSize 
} from '@ckeditor/ckeditor5-font';
import { Heading } from '@ckeditor/ckeditor5-heading';
import { Paragraph } from '@ckeditor/ckeditor5-paragraph';
import { Link, LinkImage } from '@ckeditor/ckeditor5-link';
import {
	ImageToolbar,
	ImageUpload,
	ImageStyle,
	ImageResize,
  ImageBlock,
  ImageInline,
  ImageInsert,
  ImageInsertViaUrl,
} from '@ckeditor/ckeditor5-image';
import {
	Table,
	TableToolbar,
} from '@ckeditor/ckeditor5-table';
import {  List } from '@ckeditor/ckeditor5-list';
import { SourceEditing } from '@ckeditor/ckeditor5-source-editing';
import { SimpleUploadAdapter } from '@ckeditor/ckeditor5-upload';
import { Indent, IndentBlock } from '@ckeditor/ckeditor5-indent';

// custome Plugin
import ImageSourceAttribute from '../plugins/ImageSourceAttribute'; 
import '../css/ckeditor.css';

export default class CustomEditor extends ClassicEditor {}

CustomEditor.builtinPlugins = [
  Essentials,
  Bold,
  FontFamily,
  FontSize,
  Heading,
  ImageBlock,
  ImageInline,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  // MinimalImage,
  Indent,
  IndentBlock,
  Italic,
  Link,
  LinkImage,
  List,
  Paragraph,
  SimpleUploadAdapter,
  SourceEditing,
  Strikethrough,
  Table,
  TableToolbar,
  Underline,

  // custom plugin
  ImageSourceAttribute
]

CustomEditor.defaultConfig = {
  toolbar: {
    items: [
      'sourceEditing', '|',
      'heading', '|',
      'fontFamily', 'fontSize', '|',
      'bold', 'italic', 'underline', 'strikethrough', '|',
      'link', 'insertImage', 'insertTable', '|',
      'numberedList', 'bulletedList', '|',
      'outdent', 'indent'
    ]
  },
  fontFamily: {
    options: [
      'default',
      'Arial, Helvetica, sans-serif',
      'Courier New, Courier, monospace',
      'Georgia, serif',
      'Lucida Sans Unicode, Lucida Grande, sans-serif',
      'Tahoma, Geneva, sans-serif',
      'Times New Roman, Times, serif',
      'Trebuchet MS, Helvetica, sans-serif',
      'Verdana, Geneva, sans-serif'
    ],
    supportAllValues: true
  },
  fontSize: {
    options: [8, 9, 10, 11, 12, 14, 'default', 16, 18, 24, 36],
    supportAllValues: true
  },
  heading: {
    options: [
      { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
      { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
      { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
      { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' },
      { model: 'heading4', view: 'h4', title: 'Heading 4', class: 'ck-heading_heading4' },
      { model: 'heading5', view: 'h5', title: 'Heading 5', class: 'ck-heading_heading5' },
      { model: 'heading6', view: 'h6', title: 'Heading 6', class: 'ck-heading_heading6' }
    ]
  },
  // image: MinimalImage.defaultConfig.image,
  image: {
    toolbar: [
      'toggleImageCaption', 'imageTextAlternative', '|',
      'imageStyle:inline', 'imageStyle:wrapText', 'imageStyle:breakText', '|', 'resizeImage'
    ]
  },
  link: {
    addTargetToExternalLinks: true,
    defaultProtocol: 'https://',
    decorators: {
      toggleDownloadable: {
        mode: 'manual',
        label: 'Downloadable',
        attributes: {
          download: 'file'
        }
      }
    }
  },
  table: {
    contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells']
  },
  placeholder: 'Type or paste your content here!',
  language: 'en',
  licenseKey: 'GPL'
};
