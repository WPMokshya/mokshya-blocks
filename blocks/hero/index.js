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
	var RangeControl = components.RangeControl;
	var SelectControl = components.SelectControl;
	var ToggleControl = components.ToggleControl;
	var Button = components.Button;

	var ServerSideRender = serverSideRender;

	blocks.registerBlockType( 'mokshya/hero', {
		icon: {
			foreground: '#c4622d',
			src: el(
				'svg',
				{ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': true, focusable: false },
				el( 'rect', { x: '2.75', y: '4.75', width: '18.5', height: '14.5', rx: '2', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'rect', { x: '7', y: '8', width: '10', height: '2', rx: '1', fill: 'currentColor' } ),
				el( 'rect', { x: '8.5', y: '11.5', width: '7', height: '1.25', rx: '0.625', fill: 'currentColor' } ),
				el( 'rect', { x: '9.5', y: '14.25', width: '5', height: '2.25', rx: '1.125', fill: 'currentColor' } )
			),
		},
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps( { className: 'hero-block-editor-wrapper' } );

			function onSelectImage( media ) {
				setAttributes( {
					backgroundImageUrl: media.url,
					backgroundImageId: media.id,
				} );
			}

			function onRemoveImage() {
				setAttributes( { backgroundImageUrl: '', backgroundImageId: 0 } );
			}

			return el(
				Fragment,
				{},
				el(
					InspectorControls,
					{},
					el(
						PanelBody,
						{ title: __( 'Content', 'mokshya-blocks' ), initialOpen: true },
						el( TextControl, {
							label: __( 'Heading', 'mokshya-blocks' ),
							value: attributes.heading,
							onChange: function ( value ) {
								setAttributes( { heading: value } );
							},
						} ),
						el( TextareaControl, {
							label: __( 'Subheading', 'mokshya-blocks' ),
							value: attributes.subheading,
							onChange: function ( value ) {
								setAttributes( { subheading: value } );
							},
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Buttons', 'mokshya-blocks' ), initialOpen: false },
						el( TextControl, {
							label: __( 'Primary Button Text', 'mokshya-blocks' ),
							value: attributes.primaryButtonText,
							onChange: function ( value ) {
								setAttributes( { primaryButtonText: value } );
							},
						} ),
						el( TextControl, {
							label: __( 'Primary Button URL', 'mokshya-blocks' ),
							value: attributes.primaryButtonUrl,
							onChange: function ( value ) {
								setAttributes( { primaryButtonUrl: value } );
							},
						} ),
						el( TextControl, {
							label: __( 'Secondary Button Text', 'mokshya-blocks' ),
							value: attributes.secondaryButtonText,
							onChange: function ( value ) {
								setAttributes( { secondaryButtonText: value } );
							},
						} ),
						el( TextControl, {
							label: __( 'Secondary Button URL', 'mokshya-blocks' ),
							value: attributes.secondaryButtonUrl,
							onChange: function ( value ) {
								setAttributes( { secondaryButtonUrl: value } );
							},
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Background', 'mokshya-blocks' ), initialOpen: false },
						el(
							MediaUploadCheck,
							{},
							el( MediaUpload, {
								onSelect: onSelectImage,
								allowedTypes: [ 'image' ],
								value: attributes.backgroundImageId,
								render: function ( obj ) {
									return el(
										'div',
										{ className: 'hero-block-media-controls' },
										el(
											Button,
											{ onClick: obj.open, variant: 'secondary' },
											attributes.backgroundImageUrl
												? __( 'Replace Image', 'mokshya-blocks' )
												: __( 'Select Image', 'mokshya-blocks' )
										),
										attributes.backgroundImageUrl
											? el(
													Button,
													{ onClick: onRemoveImage, variant: 'link', isDestructive: true },
													__( 'Remove', 'mokshya-blocks' )
											  )
											: null
									);
								},
							} )
						),
						el( RangeControl, {
							label: __( 'Overlay Opacity', 'mokshya-blocks' ),
							value: attributes.overlayOpacity,
							onChange: function ( value ) {
								setAttributes( { overlayOpacity: value } );
							},
							min: 0,
							max: 100,
						} ),
						el( ToggleControl, {
							label: __( 'Dark Background (no image)', 'mokshya-blocks' ),
							checked: attributes.darkMode,
							onChange: function ( value ) {
								setAttributes( { darkMode: value } );
							},
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Layout', 'mokshya-blocks' ), initialOpen: false },
						el( SelectControl, {
							label: __( 'Text Alignment', 'mokshya-blocks' ),
							value: attributes.textAlign,
							options: [
								{ label: __( 'Left', 'mokshya-blocks' ), value: 'left' },
								{ label: __( 'Center', 'mokshya-blocks' ), value: 'center' },
								{ label: __( 'Right', 'mokshya-blocks' ), value: 'right' },
							],
							onChange: function ( value ) {
								setAttributes( { textAlign: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Size', 'mokshya-blocks' ),
							value: attributes.size,
							options: [
								{ label: __( 'Small', 'mokshya-blocks' ), value: 'small' },
								{ label: __( 'Medium', 'mokshya-blocks' ), value: 'medium' },
								{ label: __( 'Large', 'mokshya-blocks' ), value: 'large' },
								{ label: __( 'Full Screen', 'mokshya-blocks' ), value: 'full' },
							],
							onChange: function ( value ) {
								setAttributes( { size: value } );
							},
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'mokshya/hero', attributes: attributes } )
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
