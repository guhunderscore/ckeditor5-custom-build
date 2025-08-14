// src/ckeditor.js
import { ClassicEditor } from '@ckeditor/ckeditor5-editor-classic';
import { Essentials } from '@ckeditor/ckeditor5-essentials';
import { 
  Bold, 
  Italic, 
  Underline, 
  // Code,
  Strikethrough 
} from '@ckeditor/ckeditor5-basic-styles';
import { 
  // FontBackgroundColor, 
  // FontColor, 
  FontFamily, 
  FontSize 
} from '@ckeditor/ckeditor5-font';
import { Heading } from '@ckeditor/ckeditor5-heading';
import { Paragraph } from '@ckeditor/ckeditor5-paragraph';
import { Link, LinkImage } from '@ckeditor/ckeditor5-link';
import {
	// Image,
	ImageToolbar,
	ImageUpload,
	ImageStyle,
	ImageResize,
	// ImageCaption,
  ImageBlock,
  ImageInline,
  ImageInsert,
  ImageInsertViaUrl,
  // ImageResizeEditing,
  // ImageResizeHandles,
  AutoImage
} from '@ckeditor/ckeditor5-image';
import {
	Table,
	TableToolbar,
	// TableProperties,
	// TableCellProperties,
  // TableCaption,
  // TableColumnResize
} from '@ckeditor/ckeditor5-table';
// import { List, TodoList, ListProperties } from '@ckeditor/ckeditor5-list';
import {  ListProperties } from '@ckeditor/ckeditor5-list';
// import { Alignment } from '@ckeditor/ckeditor5-alignment';
// import { BlockQuote } from '@ckeditor/ckeditor5-block-quote';
import { SourceEditing } from '@ckeditor/ckeditor5-source-editing';
// import { PasteFromOffice } from '@ckeditor/ckeditor5-paste-from-office';
import { SimpleUploadAdapter } from '@ckeditor/ckeditor5-upload';
// import { Base64UploadAdapter } from '@ckeditor/ckeditor5-upload'; // For development
import { Indent, IndentBlock } from '@ckeditor/ckeditor5-indent';
// import { Autoformat } from '@ckeditor/ckeditor5-autoformat';
// import { Autosave } from '@ckeditor/ckeditor5-autosave';


// import '@ckeditor/ckeditor5-theme-lark/theme/index.css';
// import './ckeditor.css';

// custome Plugin
import ImageSourceAttribute from '../plugins/ImageSourceAttribute'; 

export default class CustomEditor extends ClassicEditor {}

// CustomEditor.builtinPlugins = [
//   Essentials,
//   Bold,
//   Italic,
//   Underline,
//   Code,
//   FontBackgroundColor,
//   FontColor,
//   FontFamily,
//   FontSize,
//   Heading,
//   Paragraph,
//   Link,
//   Image,
//   ImageToolbar,
//   ImageUpload,
//   ImageStyle,
//   ImageResize,
//   ImageCaption,
//   Table,
//   TableToolbar,
//   TableProperties,
//   TableCellProperties,
//   List,
//   TodoList,
//   Alignment,
//   BlockQuote,
//   SourceEditing,
//   PasteFromOffice,
//   SimpleUploadAdapter,
//   Indent,
//   IndentBlock
// ];

CustomEditor.builtinPlugins = [
  Essentials,
  // Autoformat,
  AutoImage,
  // Autosave,
  // BlockQuote,
  Bold,
  // FontColor,
  FontFamily,
  FontSize,
  Heading,
  // Image,
  ImageBlock,
  // ImageCaption,
  ImageInline,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  // ImageResizeEditing,
  // ImageResizeHandles,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  Indent,
  IndentBlock,
  Italic,
  Link,
  LinkImage,
  // List,
  ListProperties,
  Paragraph,
  // PasteFromOffice,
  SimpleUploadAdapter,
  // Base64UploadAdapter,
  SourceEditing,
  Strikethrough,
  Table,
  // TableCaption,
  // TableCellProperties,
  // TableColumnResize,
  // TableProperties,
  TableToolbar,
  // TodoList,
  Underline,

  // custom plugin
  ImageSourceAttribute
]

CustomEditor.defaultConfig = {
  toolbar: {
    // items: [
      // 'undo', 'redo',
      // '|', 'sourceEditing',
      // '|', 'heading',
      // '|', 'fontSize', 'fontFamily', 'fontColor', 'fontBackgroundColor',
      // '|', 'bold', 'italic', 'underline', 'code',
      // '|', 'link', 'imageUpload', 'insertTable', 'blockQuote',
      // '|', 'alignment',
      // '|', 'bulletedList', 'numberedList', 'todoList', 'outdent', 'indent'
    // ]

    // items: [
    //   'undo', 'redo', '|', 'heading', '|', 'fontFamily', 'fontSize', 'fontColor', '|', 'bold', 'italic', 'underline',
    //   'strikethrough', '|', 'link', 'insertImage', 'sourceEditing', 'insertTable', 'blockQuote', '|',
    //   'bulletedList', 'numberedList', 'todoList', 'outdent', 'indent'
    // ]

    items: [
      'undo', 'redo', '|', 'sourceEditing', '|', 'heading', '|', 'fontFamily', 'fontSize', '|', 'bold', 'italic', 'underline',
      'strikethrough', '|', 'link', 'insertImage', 'insertTable', '|', 'numberedList', 'outdent', 'indent',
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
  // image: {
  //   toolbar: [
  //     'toggleImageCaption', 'imageTextAlternative',
  //     '|', 'imageStyle:inline', 'imageStyle:wrapText', 'imageStyle:breakText',
  //     '|', 'resizeImage'
  //   ]
  // },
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
  list: {
    properties: {
      styles: true,
      startIndex: true,
      reversed: true
    }
  },
  table: {
    contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells']
  },
  // table: {
  //   contentToolbar: [
  //     'tableColumn', 
  //     'tableRow', 
  //     'mergeTableCells',
  //     '|',
  //     'toggleTableCaption'
  //   ],
  //   // Tambahkan style default untuk table
  //   defaultProperties: {
  //     borderWidth: '1px',
  //     borderStyle: 'solid',
  //     borderColor: '#ccc',
  //     backgroundColor: '',
  //     alignment: 'center',
  //     width: '100%'
  //   }
  // },
  placeholder: 'Type or paste your content here!',
  language: 'en',
  licenseKey: 'GPL'
};
