/**
 * This configuration was generated using the CKEditor 5 Builder. You can modify it anytime using this link:
 * https://ckeditor.com/ckeditor-5/builder/#installation/NoNgNARATAdAzPCkQE4UBZ0HYAcAGELOAVjxx2KzxTyhBHSkwEZ9j010R8kIBTAHZI8YYMzDjxIyQF1I5AIbNm6AGYQZQA==
 */

import {
	ClassicEditor,
	Alignment,
	Autoformat,
	AutoImage,
	AutoLink,
	Autosave,
	BalloonToolbar,
	BlockQuote,
	BlockToolbar,
	Bold,
	Bookmark,
	CloudServices,
	Code,
	CodeBlock,
	Essentials,
	FontBackgroundColor,
	FontColor,
	FontFamily,
	FontSize,
	GeneralHtmlSupport,
	Heading,
	Highlight,
	HorizontalLine,
	HtmlComment,
	HtmlEmbed,
	ImageBlock,
	ImageCaption,
	ImageInline,
	ImageInsert,
	ImageInsertViaUrl,
	ImageResize,
	ImageStyle,
	ImageTextAlternative,
	ImageToolbar,
	ImageUpload,
	Indent,
	IndentBlock,
	Italic,
	Link,
	LinkImage,
	List,
	ListProperties,
	MediaEmbed,
	Mention,
	PageBreak,
	Paragraph,
	PasteFromOffice,
	RemoveFormat,
	ShowBlocks,
	Base64UploadAdapter,
	SourceEditing,
	SpecialCharacters,
	SpecialCharactersArrows,
	SpecialCharactersCurrency,
	SpecialCharactersEssentials,
	SpecialCharactersLatin,
	SpecialCharactersMathematical,
	SpecialCharactersText,
	Strikethrough,
	Style,
	Subscript,
	Superscript,
	Table,
	TableCaption,
	TableCellProperties,
	TableColumnResize,
	TableProperties,
	TableToolbar,
	TextPartLanguage,
	TextTransformation,
	TodoList,
	Underline,
	WordCount
} from 'ckeditor5';

/**
 * Create a free account with a trial: https://portal.ckeditor.com/checkout?plan=free
 */
const LICENSE_KEY = 'GPL'; // or <YOUR_LICENSE_KEY>.

const editorConfig = {
	toolbar: {
		items: [
			'sourceEditing',
			'showBlocks',
			'textPartLanguage',
			'|',
			'heading',
			'style',
			'|',
			'fontSize',
			'fontFamily',
			'fontColor',
			'fontBackgroundColor',
			'|',
			'bold',
			'italic',
			'underline',
			'strikethrough',
			'subscript',
			'superscript',
			'code',
			'removeFormat',
			'|',
			'specialCharacters',
			'horizontalLine',
			'pageBreak',
			'link',
			'bookmark',
			'insertImage',
			'insertImageViaUrl',
			'mediaEmbed',
			'insertTable',
			'highlight',
			'blockQuote',
			'codeBlock',
			'htmlEmbed',
			'|',
			'alignment',
			'|',
			'bulletedList',
			'numberedList',
			'todoList',
			'outdent',
			'indent'
		],
		shouldNotGroupWhenFull: true
	},
	plugins: [
		Alignment,
		Autoformat,
		AutoImage,
		AutoLink,
		Autosave,
		BalloonToolbar,
		BlockQuote,
		BlockToolbar,
		Bold,
		Bookmark,
		CloudServices,
		Code,
		CodeBlock,
		Essentials,
		FontBackgroundColor,
		FontColor,
		FontFamily,
		FontSize,
		GeneralHtmlSupport,
		Heading,
		Highlight,
		HorizontalLine,
		HtmlComment,
		HtmlEmbed,
		ImageBlock,
		ImageCaption,
		ImageInline,
		ImageInsert,
		ImageInsertViaUrl,
		ImageResize,
		ImageStyle,
		ImageTextAlternative,
		ImageToolbar,
		ImageUpload,
		Indent,
		IndentBlock,
		Italic,
		Link,
		LinkImage,
		List,
		ListProperties,
		MediaEmbed,
		Mention,
		PageBreak,
		Paragraph,
		PasteFromOffice,
		RemoveFormat,
		ShowBlocks,
		Base64UploadAdapter,
		SourceEditing,
		SpecialCharacters,
		SpecialCharactersArrows,
		SpecialCharactersCurrency,
		SpecialCharactersEssentials,
		SpecialCharactersLatin,
		SpecialCharactersMathematical,
		SpecialCharactersText,
		Strikethrough,
		Style,
		Subscript,
		Superscript,
		Table,
		TableCaption,
		TableCellProperties,
		TableColumnResize,
		TableProperties,
		TableToolbar,
		TextPartLanguage,
		TextTransformation,
		TodoList,
		Underline,
		WordCount
	],
	balloonToolbar: ['bold', 'italic', '|', 'link', 'insertImage', '|', 'bulletedList', 'numberedList'],
	blockToolbar: [
		'fontSize',
		'fontColor',
		'fontBackgroundColor',
		'|',
		'bold',
		'italic',
		'|',
		'link',
		'insertImage',
		'insertTable',
		'|',
		'bulletedList',
		'numberedList',
		'outdent',
		'indent'
	],
	removePlugins: ['Title'],
	placeholder:'',
	fontFamily: {
		options: [
			'default',
			'Noto Sans, sans-serif',
			'Arial, Helvetica, sans-serif',
			'Georgia, serif',
			'Times New Roman, serif'
		],
		supportAllValues: true
	},
	fontColor: {
		colors: [
			{ color: '#162f6a', label: 'Deep Navy (DBIM Key)' },
			{ color: '#214aab', label: 'Royal Blue (DBIM Accent)' },
			{ color: '#5279d7', label: 'Brand Blue (DBIM Secondary)' },
			{ color: '#a3bbf3', label: 'Light Blue (DBIM Tint)' },
			{ color: '#150202', label: 'Earthy Brown (DBIM Text)' },
			{ color: '#ffffff', label: 'White' }
		],
		columns: 3
	},
	fontBackgroundColor: {
		colors: [
			{ color: '#162f6a', label: 'Deep Navy' },
			{ color: '#214aab', label: 'Royal Blue' },
			{ color: '#5279d7', label: 'Brand Blue' },
			{ color: '#a3bbf3', label: 'Light Blue Tint' },
			{ color: '#f8f9fa', label: 'Light Grey' },
			{ color: '#ffffff', label: 'White' }
		],
		columns: 3
	},
	fontSize: {
		options: [10, 12, 14, 'default', 18, 20, 22],
		supportAllValues: true
	},
	heading: {
		options: [
			{
				model: 'paragraph',
				title: 'Paragraph',
				class: 'ck-heading_paragraph'
			},
			{
				model: 'heading1',
				view: 'h1',
				title: 'Heading 1',
				class: 'ck-heading_heading1'
			},
			{
				model: 'heading2',
				view: 'h2',
				title: 'Heading 2',
				class: 'ck-heading_heading2'
			},
			{
				model: 'heading3',
				view: 'h3',
				title: 'Heading 3',
				class: 'ck-heading_heading3'
			},
			{
				model: 'heading4',
				view: 'h4',
				title: 'Heading 4',
				class: 'ck-heading_heading4'
			},
			{
				model: 'heading5',
				view: 'h5',
				title: 'Heading 5',
				class: 'ck-heading_heading5'
			},
			{
				model: 'heading6',
				view: 'h6',
				title: 'Heading 6',
				class: 'ck-heading_heading6'
			}
		]
	},
	htmlSupport: {
	    allow: [
	        {
	            name: /^.*$/,
	            styles: true,
	            attributes: true,
	            classes: true
	        },
	        {
	            name: 'td',
	            styles: {
	                'border-radius': true
	            }
	        },
	        {
	            name: 'th',
	            styles: {
	                'border-radius': true
	            }
	        }
	    ]
	},
	image: {
	    toolbar: [
	        'toggleImageCaption',
	        'imageTextAlternative',
	        '|',
	        'imageStyle:block',
	        'imageStyle:side',
	        'imageStyle:alignLeft',
	        'imageStyle:alignRight',
	        'imageStyle:alignCenter',
	        'imageStyle:alignBlockLeft',
	        'imageStyle:alignBlockRight',
	        '|',
	        'resizeImage'
	    ],
	    styles: {
	        options: [
	            'block',
	            'side',
	            'alignLeft',
	            'alignRight',
	            'alignCenter',
	            'alignBlockLeft',
	            'alignBlockRight'
	        ]
	    },
	},
/*	simpleUpload: {
		            uploadUrl: '/uploadImages',
		            withCredentials: true,
		            headers: {
						'X-CSRF-TOKEN' : $('meta[name="_csrf"]').attr('content'),
					    'X-XSRF-HEADER' : $('meta[name="_csrf_header"]').attr('content')		                
		            }
		        
	   },*/

	licenseKey: LICENSE_KEY,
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
			},
			openInNewTab: {
				mode: 'manual',
				label: 'Open in new tab',
				attributes: {
					target: '_blank',
					rel: 'noopener noreferrer'
				}
			},
			noUnderline: {
				mode: 'manual',
				label: 'No Underline',
				attributes: {
					style: 'text-decoration: none'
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
	mention: {
		feeds: [
			{
				marker: '@',
				feed: [
					/* See: https://ckeditor.com/docs/ckeditor5/latest/features/mentions.html */
				]
			}
		]
	},
	menuBar: {
		isVisible: true
	},
	/*placeholder: 'Type or paste your content here!',*/
	style: {
		definitions: [
			{
				name: 'Article category',
				element: 'h3',
				classes: ['category']
			},
			{
				name: 'Title',
				element: 'h2',
				classes: ['document-title']
			},
			{
				name: 'Subtitle',
				element: 'h3',
				classes: ['document-subtitle']
			},
			{
				name: 'Info box',
				element: 'p',
				classes: ['info-box']
			},
			{
				name: 'Side quote',
				element: 'blockquote',
				classes: ['side-quote']
			},
			{
				name: 'Marker',
				element: 'span',
				classes: ['marker']
			},
			{
				name: 'Spoiler',
				element: 'span',
				classes: ['spoiler']
			},
			{
				name: 'Code (dark)',
				element: 'pre',
				classes: ['fancy-code', 'fancy-code-dark']
			},
			{
				name: 'Code (bright)',
				element: 'pre',
				classes: ['fancy-code', 'fancy-code-bright']
			}
		]
	},
	table: {
	    contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells', 'tableProperties', 'tableCellProperties'],
	    tableProperties: {
	        borderColors: [
	            { color: '#162f6a', label: 'DBIM Key Blue' },
	            { color: '#214aab', label: 'DBIM Royal Blue' },
	            { color: '#5279d7', label: 'DBIM Accent Blue' },
	            { color: '#a3bbf3', label: 'DBIM Light Blue' },
	            { color: '#c6c6c6', label: 'Grey Border' }
	        ],
	        backgroundColors: [
	            { color: '#162f6a', label: 'DBIM Key Blue' },
	            { color: '#214aab', label: 'DBIM Royal Blue' },
	            { color: '#5279d7', label: 'DBIM Accent Blue' },
	            { color: '#a3bbf3', label: 'DBIM Light Blue' },
	            { color: '#f8f9fa', label: 'Light Grey' },
	            { color: '#ffffff', label: 'White' }
	        ]
	    },
	    tableCellProperties: {
	        borderColors: [
	            { color: '#162f6a', label: 'DBIM Key Blue' },
	            { color: '#214aab', label: 'DBIM Royal Blue' },
	            { color: '#5279d7', label: 'DBIM Accent Blue' },
	            { color: '#a3bbf3', label: 'DBIM Light Blue' },
	            { color: '#ebeaea', label: 'Linen' },
	            { color: '#c6c6c6', label: 'Grey Border' }
	        ],
	        backgroundColors: [
	            { color: '#162f6a', label: 'DBIM Key Blue' },
	            { color: '#214aab', label: 'DBIM Royal Blue' },
	            { color: '#5279d7', label: 'DBIM Accent Blue' },
	            { color: '#a3bbf3', label: 'DBIM Light Blue' },
	            { color: '#f8f9fa', label: 'Light Grey' },
	            { color: '#ffffff', label: 'White' }
	        ]
	    }
	},
};

window.ClassicEditor = ClassicEditor;
window.editorConfig = editorConfig;

const editorEl = document.querySelector('#editor');
if (editorEl) {
	const initialData = editorEl.value || editorEl.innerHTML || '';
	const cfg = Object.assign({}, editorConfig);
	if (initialData && initialData.trim() !== '') {
		cfg.initialData = initialData;
	}
	ClassicEditor.create(editorEl, cfg).then(editor => {
		window.editor = editor;
		if (initialData && initialData.trim() !== '' && (!editor.getData() || editor.getData().trim() === '')) {
			editor.setData(initialData);
		}
		console.log("CKEditor #editor initialized successfully, data length: " + editor.getData().length);
	}).catch(err => {
		console.error("CKEditor #editor initialization error:", err);
	});
}

const editorHiEl = document.querySelector('#editor_hi');
if (editorHiEl) {
	const initialDataHi = editorHiEl.value || editorHiEl.innerHTML || '';
	const cfgHi = Object.assign({}, editorConfig);
	if (initialDataHi && initialDataHi.trim() !== '') {
		cfgHi.initialData = initialDataHi;
	}
	ClassicEditor.create(editorHiEl, cfgHi).then(editor => {
		window.editor_hi = editor;
		if (initialDataHi && initialDataHi.trim() !== '' && (!editor.getData() || editor.getData().trim() === '')) {
			editor.setData(initialDataHi);
		}
		console.log("CKEditor #editor_hi initialized successfully, data length: " + editor.getData().length);
	}).catch(err => {
		console.error("CKEditor #editor_hi initialization error:", err);
	});
}


