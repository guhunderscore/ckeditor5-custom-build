# Custom CKEditor 5 Build

This repository contains a custom build of CKEditor 5, created with a specific set of plugins and configurations, including a custom plugin to handle image source attributes.

---

## English Version

### Table of Contents
1.  [About This Build](#about-this-build)
2.  [Features](#features)
3.  [Prerequisites](#prerequisites)
4.  [Installation](#installation)
5.  [Development Mode](#development-mode)
6.  [Building for Production](#building-for-production)
7.  [Usage](#usage)
8.  [Customization](#customization)

### About This Build

This is a custom CKEditor 5 build that has been structured for easy integration into web projects. It includes a curated set of official plugins, a predefined toolbar, and a custom plugin (`ImageSourceAttribute`).

The project is configured with Webpack for both a local development server with hot-reloading and for creating optimized production builds.

### Features

This build includes the following CKEditor 5 plugins:

*   **Core**: `Essentials`, `Paragraph`
*   **Basic Styles**: `Bold`, `Italic`, `Underline`, `Strikethrough`
*   **Font**: `FontFamily`, `FontSize`
*   **Structure**: `Heading`, `Indent`, `IndentBlock`
*   **Media**: `AutoImage`, `ImageBlock`, `ImageInline`, `ImageInsert`, `ImageInsertViaUrl`, `ImageResize`, `ImageStyle`, `ImageToolbar`, `ImageUpload`
*   **Link**: `Link`, `LinkImage`
*   **Table**: `Table`, `TableToolbar`
*   **List**: `ListProperties`
*   **Utilities**: `SourceEditing`, `SimpleUploadAdapter`
*   **Custom Plugin**: `ImageSourceAttribute` - A custom plugin for handling the `source` attribute on images.

### Prerequisites

*   [Node.js](https://nodejs.org/) (v16.x or higher recommended)
*   [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation

1.  Clone this repository:
    ```bash
    git clone <your-repository-url>
    cd <repository-directory>
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

### Development Mode

To run the editor in a local development environment, use the following command. This will start a webpack dev server with hot-reloading.

```bash
npm run dev
```

This will open a new tab in your browser (usually at `http://localhost:9000`) where you can see the editor. Changes to source files in the `src/` directory will automatically reload the browser.

### Building for Production

To build and bundle the editor for production, run the following command:

```bash
npm run build
```

This command will generate optimized, minified JavaScript and CSS files in the `build/` directory. These are the files you will deploy with your application.

### Usage

After building the project, you can include the generated files in your application's HTML file like this:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Application</title>
    <!-- The CSS bundle is injected automatically by the dev server,
         but for production you might link it manually if needed. -->
</head>
<body>

    <textarea name="content" id="editor">
        <p>This is the initial content of the editor.</p>
    </textarea>

    <!-- The script that contains the CKEditor build -->
    <script src="build/ckeditor.bundle.js"></script>

    <script>
        // The CustomEditor is available globally
        CustomEditor
            .create(document.querySelector('#editor'))
            .then(editor => {
                console.log('Editor is ready to use!', editor);
                window.editor = editor; // For debugging
            })
            .catch(error => {
                console.error('Error during editor initialization.', error);
            });
    </script>

</body>
</html>
```
*Note: Your current Webpack configuration uses `style-loader`, which injects CSS into the DOM via JavaScript. You won't have a separate `.css` file in the `build` folder unless you switch to `MiniCssExtractPlugin`.*

### Customization

You can customize the editor by modifying the following files:

*   **`src/js/ckeditor5-custom.js`**:
    *   **Add/Remove Plugins**: Modify the `CustomEditor.builtinPlugins` array. Remember to import/remove the corresponding plugin modules.
    *   **Configure the Toolbar**: Modify the `toolbar.items` array within `CustomEditor.defaultConfig`.
    *   **Change Editor Config**: Add or change properties in the `CustomEditor.defaultConfig` object (e.g., `fontFamily`, `fontSize`).

*   **`src/plugins/`**:
    *   You can add or modify your own custom plugins in this directory. Make sure to include them in `ckeditor5-custom.js` if you do.

After making any changes, restart the dev server or run `npm run build` to see them take effect.

---

## Versi Bahasa Indonesia

### Daftar Isi
1.  [Tentang Build Ini](#tentang-build-ini-1)
2.  [Fitur](#fitur-1)
3.  [Prasyarat](#prasyarat-1)
4.  [Instalasi](#instalasi-1)
5.  [Mode Development](#mode-development-1)
6.  [Build untuk Produksi](#build-untuk-produksi-1)
7.  [Penggunaan](#penggunaan-1)
8.  [Kustomisasi](#kustomisasi-1)

### Tentang Build Ini

Ini adalah build kustom dari CKEditor 5 yang telah disusun untuk integrasi yang mudah ke dalam proyek web. Build ini mencakup serangkaian plugin resmi yang dipilih, toolbar yang telah ditentukan sebelumnya, dan sebuah plugin kustom (`ImageSourceAttribute`).

Proyek ini dikonfigurasi dengan Webpack untuk server pengembangan lokal dengan *hot-reloading* dan untuk membuat build produksi yang teroptimasi.

### Fitur

Build ini mencakup plugin-plugin CKEditor 5 berikut:

*   **Inti**: `Essentials`, `Paragraph`
*   **Gaya Dasar**: `Bold`, `Italic`, `Underline`, `Strikethrough`
*   **Font**: `FontFamily`, `FontSize`
*   **Struktur**: `Heading`, `Indent`, `IndentBlock`
*   **Media**: `AutoImage`, `ImageBlock`, `ImageInline`, `ImageInsert`, `ImageInsertViaUrl`, `ImageResize`, `ImageStyle`, `ImageToolbar`, `ImageUpload`
*   **Tautan**: `Link`, `LinkImage`
*   **Tabel**: `Table`, `TableToolbar`
*   **Daftar**: `ListProperties`
*   **Utilitas**: `SourceEditing`, `SimpleUploadAdapter`
*   **Plugin Kustom**: `ImageSourceAttribute` - Plugin kustom untuk menangani atribut `source` pada gambar.

### Prasyarat

*   [Node.js](https://nodejs.org/) (disarankan v16.x atau lebih tinggi)
*   [npm](https://www.npmjs.com/) (biasanya sudah terinstal bersama Node.js)

### Instalasi

1.  Clone repositori ini:
    ```bash
    git clone <url-repositori-anda>
    cd <direktori-repositori>
    ```

2.  Instal dependensi:
    ```bash
    npm install
    ```

### Mode Development

Untuk menjalankan editor di lingkungan pengembangan lokal, gunakan perintah berikut. Ini akan memulai server pengembangan webpack dengan *hot-reloading*.

```bash
npm run dev
```

Ini akan membuka tab baru di browser Anda (biasanya di `http://localhost:9000`) di mana Anda dapat melihat editornya. Perubahan pada file sumber di direktori `src/` akan secara otomatis memuat ulang browser.

### Build untuk Produksi

Untuk melakukan build dan bundel editor untuk produksi, jalankan perintah berikut:

```bash
npm run build
```

Perintah ini akan menghasilkan file JavaScript dan CSS yang teroptimasi dan diminifikasi di direktori `build/`. File-file inilah yang akan Anda deploy bersama aplikasi Anda.

### Penggunaan

Setelah melakukan build proyek, Anda dapat menyertakan file yang dihasilkan di file HTML aplikasi Anda seperti ini:

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Aplikasi Saya</title>
