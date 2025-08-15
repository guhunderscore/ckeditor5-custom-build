import { Plugin } from '@ckeditor/ckeditor5-core';

export default class ImageDataSourcePlugin extends Plugin {
  init() {
    const editor = this.editor;

    // Listen whenever there is a change in model data
    editor.model.document.on('change:data', () => {
      editor.model.change(writer => {
        for (const element of editor.model.document.getRoot().getChildren()) {
          this._updateDataSource(element, writer);
        }
      });
    });

    // Downcast handler so that attributes are stored in <img>
    editor.conversion.for('downcast').add(dispatcher => {
      dispatcher.on('insert:imageBlock', (evt, data, conversionApi) => {
        this._applyDataSourceToView(data.item, conversionApi);
      });

      // Tambahkan handler untuk imageInline
      dispatcher.on('insert:imageInline', (evt, data, conversionApi) => {
        this._applyDataSourceToView(data.item, conversionApi);
      });
    });
  }

  _applyDataSourceToView(modelItem, conversionApi) {
    const viewWriter = conversionApi.writer;
    const viewElement = conversionApi.mapper.toViewElement(modelItem);
    const img = this._findImg(viewElement);

    if (img) {
      const src = img.getAttribute('src') || '';
      viewWriter.setAttribute('data-source-type', this._detectSource(src), img);
    }
  }

  _findImg(viewElement) {
    if (!viewElement) return null;
    for (const child of viewElement.getChildren()) {
      if (child.is('element', 'img')) {
        return child;
      }
    }
    return null;
  }

  _detectSource(src) {
    if (!src) return '';
    if (src.startsWith('data:')) return 'file';
    if (/^https?:\/\//i.test(src)) return 'url';
    return 'file';
  }

  _updateDataSource(element, writer) {
    if (!element.is('element', 'imageBlock') && !element.is('element', 'imageInline')) return;

    const src = element.getAttribute('src') || '';
    const viewFigure = this.editor.editing.mapper.toViewElement(element);
    const img = this._findImg(viewFigure);

    if (img) {
      const source = this._detectSource(src);
      if (img.getAttribute('data-source-type') !== source) {
        writer.setAttribute('data-source-type', source, element);
        this.editor.editing.view.change(viewWriter => {
          viewWriter.setAttribute('data-source-type', source, img);
        });
      }
    }
  }
}
