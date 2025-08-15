import { Image } from '@ckeditor/ckeditor5-image/src/image';
import { ImageToolbar } from '@ckeditor/ckeditor5-image/src/imagetoolbar';
import { ImageStyle } from '@ckeditor/ckeditor5-image/src/imagestyle';
import { ImageResize } from '@ckeditor/ckeditor5-image/src/imageresize';
import { LinkImage } from '@ckeditor/ckeditor5-link/src/linkimage';
import { LinkImageEditing } from '@ckeditor/ckeditor5-link/src/linkimageediting';

// Take the smallest subset of image features
export default class MinimalImage extends Image {
  static get requires() {
    return [
      ...super.requires, 
      ImageToolbar, ImageStyle, ImageResize, LinkImageEditing, LinkImage
    ]
  }

  static get defaultConfig() {
    return {
      image: {
        styles: [
          'alignLeft', 
          'alignCenter', 
          'alignRight'
        ],
        resizeOptions: [
          { name: 'resizeImage:original', label: 'Original', value: null },
          { name: 'resizeImage:25', label: '25%', value: '25' },
          { name: 'resizeImage:50', label: '50%', value: '50' }
        ],
        toolbar: [
          'imageStyle:alignLeft',
          'imageStyle:alignCenter',
          'imageStyle:alignRight',
          '|',
          'resizeImage'
        ]
      }
    };
  }
}
