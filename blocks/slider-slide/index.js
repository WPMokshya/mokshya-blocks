( function ( blocks, element, blockEditor, components, serverSideRender, i18n ) {
	var el = element.createElement;
	var Fragment = element.Fragment;
	var __ = i18n.__;

	var InspectorControls = blockEditor.InspectorControls;
	var MediaUpload = blockEditor.MediaUpload;
	var MediaUploadCheck = blockEditor.MediaUploadCheck;
	var useBlockProps = blockEditor.useBlockProps;

	var PanelBody = components.PanelBody;
	var TextControl = components.TextControl;
	var TextareaControl = components.TextareaControl;
	var SelectControl = components.SelectControl;
	var Button = components.Button;

	var ServerSideRender = serverSideRender;

	blocks.registerBlockType( 'mokshya/slider-slide', {
		icon: {
			foreground: '#c4622d',
			src: el(
				'svg',
				{ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': true, focusable: false },
				el( 'rect', { x: '2.75', y: '3.75', width: '18.5', height: '12.5', rx: '1.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'path', { d: 'M6 13.25l3.5-4 2.5 3 2-2 4 3', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'circle', { cx: '16.75', cy: '7.25', r: '1.25', fill: 'currentColor' } ),
				el( 'rect', { x: '2.75', y: '18.75', width: '12', height: '1.5', rx: '0.75', fill: 'currentColor' } )
			),
		},
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps( { className: 'slider-slide-block-editor-wrapper' } );

			function onSelectMedia( media ) {
				setAttributes( {
					mediaId: media.id,
					mediaUrl: media.url,
					mediaAlt: media.alt || '',
					mediaType: media.type === 'video' ? 'video' : 'image',
				} );
			}

			function onRemoveMedia() {
				setAttributes( { mediaId: 0, mediaUrl: '', mediaAlt: '' } );
			}

			return el(
				Fragment,
				{},
				el(
					InspectorControls,
					{},
					el(
						PanelBody,
						{ title: __( 'Media', 'mokshya-blocks' ), initialOpen: true },
						el(
							MediaUploadCheck,
							{},
							el( MediaUpload, {
								onSelect: onSelectMedia,
								allowedTypes: [ 'image', 'video' ],
								value: attributes.mediaId,
								render: function ( obj ) {
									return el(
										'div',
										{ className: 'slider-slide-block-media-controls' },
										el(
											Button,
											{ onClick: obj.open, variant: 'secondary' },
											attributes.mediaUrl
												? __( 'Replace Media', 'mokshya-blocks' )
												: __( 'Select Media', 'mokshya-blocks' )
										),
										attributes.mediaUrl
											? el(
													Button,
													{ onClick: onRemoveMedia, variant: 'link', isDestructive: true },
													__( 'Remove', 'mokshya-blocks' )
											  )
											: null
									);
								},
							} )
						),
						el( TextControl, {
							label: __( 'Alt Text', 'mokshya-blocks' ),
							value: attributes.mediaAlt,
							onChange: function ( value ) {
								setAttributes( { mediaAlt: value } );
							},
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Caption & CTA', 'mokshya-blocks' ), initialOpen: false },
						el( TextareaControl, {
							label: __( 'Caption', 'mokshya-blocks' ),
							value: attributes.caption,
							onChange: function ( value ) {
								setAttributes( { caption: value } );
							},
						} ),
						el( TextControl, {
							label: __( 'Button Text', 'mokshya-blocks' ),
							value: attributes.ctaText,
							onChange: function ( value ) {
								setAttributes( { ctaText: value } );
							},
						} ),
						el( TextControl, {
							label: __( 'Button URL', 'mokshya-blocks' ),
							value: attributes.ctaUrl,
							onChange: function ( value ) {
								setAttributes( { ctaUrl: value } );
							},
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'mokshya/slider-slide', attributes: attributes } )
				)
			);
		},
		save: function () {
			return null;
		},
	} );
} )(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor,
	window.wp.components,
	window.wp.serverSideRender,
	window.wp.i18n
);
