( function ( blocks, element, blockEditor, components, serverSideRender, i18n, apiFetch ) {
	var el = element.createElement;
	var Fragment = element.Fragment;
	var useState = element.useState;
	var useEffect = element.useEffect;
	var __ = i18n.__;

	var InspectorControls = blockEditor.InspectorControls;
	var useBlockProps = blockEditor.useBlockProps;

	var PanelBody = components.PanelBody;
	var SelectControl = components.SelectControl;
	var RangeControl = components.RangeControl;
	var ToggleControl = components.ToggleControl;
	var TextControl = components.TextControl;

	var ServerSideRender = serverSideRender;

	blocks.registerBlockType( 'mokshya/featured-post', {
		icon: {
			foreground: '#c4622d',
			src: el(
				'svg',
				{ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': true, focusable: false },
				el( 'rect', { x: '2.75', y: '3.75', width: '8', height: '16.5', rx: '1.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'rect', { x: '4.5', y: '5.5', width: '4.5', height: '4.5', rx: '0.75', fill: 'currentColor' } ),
				el( 'rect', { x: '4.5', y: '12', width: '4.5', height: '1.25', rx: '0.625', fill: 'currentColor' } ),
				el( 'rect', { x: '4.5', y: '14.75', width: '3', height: '1.25', rx: '0.625', fill: 'currentColor' } ),
				el( 'rect', { x: '13.25', y: '3.75', width: '8', height: '16.5', rx: '1.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'rect', { x: '15', y: '5.5', width: '4.5', height: '4.5', rx: '0.75', fill: 'currentColor' } ),
				el( 'rect', { x: '15', y: '12', width: '4.5', height: '1.25', rx: '0.625', fill: 'currentColor' } ),
				el( 'rect', { x: '15', y: '14.75', width: '3', height: '1.25', rx: '0.625', fill: 'currentColor' } )
			),
		},
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps( { className: 'featured-post-block-editor-wrapper' } );

			var categoriesState = useState( [] );
			var categories = categoriesState[ 0 ], setCategories = categoriesState[ 1 ];

			var authorsState = useState( [] );
			var authors = authorsState[ 0 ], setAuthors = authorsState[ 1 ];

			useEffect( function () {
				apiFetch( { path: '/wp/v2/categories?per_page=100&orderby=name&order=asc' } )
					.then( function ( items ) {
						setCategories( Array.isArray( items ) ? items : [] );
					} )
					.catch( function () {
						setCategories( [] );
					} );

				apiFetch( { path: '/wp/v2/users?who=authors&per_page=100' } )
					.then( function ( items ) {
						setAuthors( Array.isArray( items ) ? items : [] );
					} )
					.catch( function () {
						setAuthors( [] );
					} );
			}, [] );

			return el(
				Fragment,
				{},
				el(
					InspectorControls,
					{},
					el(
						PanelBody,
						{ title: __( 'Query', 'mokshya-blocks' ), initialOpen: true },
						el( RangeControl, {
							label: __( 'Number of Posts', 'mokshya-blocks' ),
							value: attributes.postsToShow,
							onChange: function ( value ) {
								setAttributes( { postsToShow: value } );
							},
							min: 1,
							max: 12,
						} ),
						el( SelectControl, {
							label: __( 'Category', 'mokshya-blocks' ),
							value: String( attributes.categoryId || '' ),
							options: [ { label: __( 'All Categories', 'mokshya-blocks' ), value: '' } ].concat(
								categories.map( function ( cat ) {
									return { label: cat.name, value: String( cat.id ) };
								} )
							),
							onChange: function ( value ) {
								setAttributes( { categoryId: value ? parseInt( value, 10 ) : 0 } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Author', 'mokshya-blocks' ),
							value: String( attributes.authorId || '' ),
							options: [ { label: __( 'All Authors', 'mokshya-blocks' ), value: '' } ].concat(
								authors.map( function ( author ) {
									return { label: author.name, value: String( author.id ) };
								} )
							),
							onChange: function ( value ) {
								setAttributes( { authorId: value ? parseInt( value, 10 ) : 0 } );
							},
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Layout', 'mokshya-blocks' ), initialOpen: true },
						el( SelectControl, {
							label: __( 'Card Layout', 'mokshya-blocks' ),
							value: attributes.layout,
							options: [
								{ label: __( 'Image Top', 'mokshya-blocks' ), value: 'image-top' },
								{ label: __( 'Image Left', 'mokshya-blocks' ), value: 'image-left' },
								{ label: __( 'Text Only', 'mokshya-blocks' ), value: 'text-only' },
							],
							onChange: function ( value ) {
								setAttributes( { layout: value } );
							},
						} ),
						el( ToggleControl, {
							label: __( 'Feature First Post', 'mokshya-blocks' ),
							help: __( 'Displays the first post as a large full-width feature item above the rest.', 'mokshya-blocks' ),
							checked: attributes.featureFirstPost,
							onChange: function ( value ) {
								setAttributes( { featureFirstPost: value } );
							},
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Display', 'mokshya-blocks' ), initialOpen: false },
						el( ToggleControl, {
							label: __( 'Show Category Tag', 'mokshya-blocks' ),
							checked: attributes.showCategory,
							onChange: function ( value ) {
								setAttributes( { showCategory: value } );
							},
						} ),
						el( ToggleControl, {
							label: __( 'Show Excerpt', 'mokshya-blocks' ),
							checked: attributes.showExcerpt,
							onChange: function ( value ) {
								setAttributes( { showExcerpt: value } );
							},
						} ),
						el( ToggleControl, {
							label: __( 'Show Date', 'mokshya-blocks' ),
							checked: attributes.showDate,
							onChange: function ( value ) {
								setAttributes( { showDate: value } );
							},
						} ),
						el( ToggleControl, {
							label: __( 'Show Author', 'mokshya-blocks' ),
							checked: attributes.showAuthor,
							onChange: function ( value ) {
								setAttributes( { showAuthor: value } );
							},
						} ),
						attributes.showAuthor
							? el( ToggleControl, {
									label: __( 'Show Author Avatar', 'mokshya-blocks' ),
									checked: attributes.showAuthorAvatar,
									onChange: function ( value ) {
										setAttributes( { showAuthorAvatar: value } );
									},
							  } )
							: null,
						el( ToggleControl, {
							label: __( 'Show Read Time', 'mokshya-blocks' ),
							checked: attributes.showReadTime,
							onChange: function ( value ) {
								setAttributes( { showReadTime: value } );
							},
						} ),
						attributes.showReadTime
							? el( TextControl, {
									label: __( 'Read Time Override', 'mokshya-blocks' ),
									help: __( 'Leave blank to auto-estimate from the post content. Applies to every card.', 'mokshya-blocks' ),
									value: attributes.readTimeOverride,
									onChange: function ( value ) {
										setAttributes( { readTimeOverride: value } );
									},
							  } )
							: null
					)
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'mokshya/featured-post', attributes: attributes } )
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
	window.wp.i18n,
	window.wp.apiFetch
);
