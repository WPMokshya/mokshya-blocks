( function ( blocks, element, blockEditor, components, serverSideRender, i18n ) {
	var el = element.createElement;
	var Fragment = element.Fragment;
	var __ = i18n.__;
	var sprintf = i18n.sprintf;

	var InspectorControls = blockEditor.InspectorControls;
	var MediaUpload = blockEditor.MediaUpload;
	var MediaUploadCheck = blockEditor.MediaUploadCheck;
	var useBlockProps = blockEditor.useBlockProps;

	var PanelBody = components.PanelBody;
	var TextControl = components.TextControl;
	var TextareaControl = components.TextareaControl;
	var RangeControl = components.RangeControl;
	var SelectControl = components.SelectControl;
	var Button = components.Button;
	var ServerSideRender = serverSideRender;

	function createTestimonial() {
		return {
			quote: __( 'Add a customer quote.', 'mokshya-blocks' ),
			authorName: __( 'Customer Name', 'mokshya-blocks' ),
			authorRole: __( 'Customer Role', 'mokshya-blocks' ),
			imageUrl: '',
			imageId: 0,
			rating: 5,
		};
	}

	blocks.registerBlockType( 'mokshya/testimonial', {
		icon: {
			foreground: '#c4622d',
			src: el(
				'svg',
				{ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': true, focusable: false },
				el( 'path', { d: 'M4.75 3.75h14.5a2 2 0 012 2v9a2 2 0 01-2 2H11l-4.25 3.5v-3.5h-2a2 2 0 01-2-2v-9a2 2 0 012-2z', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'path', { d: 'M7.5 7.5h3.25v2.75c0 1.65-.95 2.7-2.5 3.1l-.4-.95c.85-.35 1.25-.95 1.3-1.65H7.5z', fill: 'currentColor' } ),
				el( 'path', { d: 'M13.25 7.5h3.25v2.75c0 1.65-.95 2.7-2.5 3.1l-.4-.95c.85-.35 1.25-.95 1.3-1.65h-1.65z', fill: 'currentColor' } )
			),
		},
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps( { className: 'testimonial-block-editor-wrapper' } );
			var testimonials = Array.isArray( attributes.testimonials ) && attributes.testimonials.length
				? attributes.testimonials
				: [ createTestimonial() ];
			var numberToShow = Math.min( 4, Math.max( 1, attributes.numberToShow || 1 ) );

			function updateTestimonial( index, changes ) {
				var nextTestimonials = testimonials.slice();
				nextTestimonials[ index ] = Object.assign( {}, nextTestimonials[ index ], changes );
				setAttributes( { testimonials: nextTestimonials } );
			}

			function setNumberToShow( value ) {
				var count = Math.max( 1, value || 1 );
				var nextTestimonials = testimonials.slice();
				while ( nextTestimonials.length < count ) {
					nextTestimonials.push( createTestimonial() );
				}
				setAttributes( { testimonials: nextTestimonials, numberToShow: count } );
			}

			return el(
				Fragment,
				{},
				el(
					InspectorControls,
					{},
					el(
						PanelBody,
						{ title: __( 'Section Header', 'mokshya-blocks' ), initialOpen: true },
						el( TextControl, {
							label: __( 'Title', 'mokshya-blocks' ),
							value: attributes.title,
							help: __( 'Optional heading displayed above the testimonials.', 'mokshya-blocks' ),
							onChange: function ( value ) { setAttributes( { title: value } ); },
						} ),
						el( TextareaControl, {
							label: __( 'Description', 'mokshya-blocks' ),
							value: attributes.description,
							help: __( 'Optional supporting text displayed below the title.', 'mokshya-blocks' ),
							onChange: function ( value ) { setAttributes( { description: value } ); },
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Slider', 'mokshya-blocks' ), initialOpen: true },
						el( RangeControl, {
							label: __( 'Testimonials Visible at Once', 'mokshya-blocks' ),
							help: __( 'Choose how many testimonials appear side by side at the same time.', 'mokshya-blocks' ),
							value: numberToShow,
							min: 1,
							max: 10,
							onChange: setNumberToShow,
						} )
					),
					testimonials.map( function ( testimonial, index ) {
						return el(
							PanelBody,
							{ title: sprintf( /* translators: %d: testimonial number. */ __( 'Testimonial %d', 'mokshya-blocks' ), index + 1 ), initialOpen: index === 0, key: index },
							el( TextareaControl, {
								label: __( 'Quote', 'mokshya-blocks' ),
								value: testimonial.quote,
								onChange: function ( value ) { updateTestimonial( index, { quote: value } ); },
							} ),
							el( TextControl, {
								label: __( 'Author Name', 'mokshya-blocks' ),
								value: testimonial.authorName,
								onChange: function ( value ) { updateTestimonial( index, { authorName: value } ); },
							} ),
							el( TextControl, {
								label: __( 'Author Role', 'mokshya-blocks' ),
								value: testimonial.authorRole,
								onChange: function ( value ) { updateTestimonial( index, { authorRole: value } ); },
							} ),
							el( RangeControl, {
								label: __( 'Rating', 'mokshya-blocks' ), value: testimonial.rating, min: 0, max: 5,
								onChange: function ( value ) { updateTestimonial( index, { rating: value } ); },
							} ),
							el( MediaUploadCheck, {}, el( MediaUpload, {
								onSelect: function ( media ) { updateTestimonial( index, { imageUrl: media.url, imageId: media.id } ); },
								allowedTypes: [ 'image' ], value: testimonial.imageId,
								render: function ( obj ) { return el( Button, { onClick: obj.open, variant: 'secondary' }, testimonial.imageUrl ? __( 'Replace Avatar', 'mokshya-blocks' ) : __( 'Select Avatar', 'mokshya-blocks' ) ); },
							} ) )
						);
					} ),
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
							onChange: function ( value ) { setAttributes( { textAlign: value } ); },
						} )
					)
				),
				el( 'div', blockProps, el( ServerSideRender, { block: 'mokshya/testimonial', attributes: attributes } ) )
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
