( function ( blocks, element, blockEditor, components, i18n, data ) {
	var el = element.createElement;
	var Fragment = element.Fragment;
	var useState = element.useState;
	var useEffect = element.useEffect;
	var __ = i18n.__;

	var InspectorControls = blockEditor.InspectorControls;
	var InnerBlocks = blockEditor.InnerBlocks;
	var useBlockProps = blockEditor.useBlockProps;

	var PanelBody = components.PanelBody;
	var SelectControl = components.SelectControl;
	var RangeControl = components.RangeControl;
	var ToggleControl = components.ToggleControl;

	var useSelect = data.useSelect;
	var useDispatch = data.useDispatch;

	var ALLOWED_BLOCKS = [ 'mokshya/featured-post', 'mokshya/slider-slide' ];
	var TEMPLATE = [ [ 'mokshya/slider-slide' ], [ 'mokshya/slider-slide' ] ];

	blocks.registerBlockType( 'mokshya/slider', {
		icon: {
			foreground: '#c4622d',
			src: el(
				'svg',
				{ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': true, focusable: false },
				el( 'rect', { x: '5.75', y: '3.75', width: '12.5', height: '12.5', rx: '1.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'path', { d: 'M8.5 13.5l2.5-3 2 2 1.5-1.5 1.5 2.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'circle', { cx: '14.75', cy: '7.25', r: '1.25', fill: 'currentColor' } ),
				el( 'path', { d: 'M3.25 7.5L1.75 10l1.5 2.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'path', { d: 'M20.75 7.5l1.5 2.5-1.5 2.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' } ),
				el( 'circle', { cx: '8.5', cy: '20', r: '1', fill: 'currentColor', opacity: '0.45' } ),
				el( 'circle', { cx: '12', cy: '20', r: '1.25', fill: 'currentColor' } ),
				el( 'circle', { cx: '15.5', cy: '20', r: '1', fill: 'currentColor', opacity: '0.45' } )
			),
		},
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var clientId = props.clientId;

			var previewClassName = [
				'slider-block',
				'slider-block--style-' + attributes.style,
				'slider-block--gap-' + attributes.gap,
				attributes.arrowsEnabled ? 'slider-block--arrows-' + attributes.arrowsPosition : '',
			].join( ' ' ).trim();

			var blockProps = useBlockProps( {
				className: 'slider-block-editor-wrapper ' + previewClassName,
				style: { '--sl-slides-per-view': attributes.slidesPerView },
			} );

			// Live slide data drives the pagination/thumbnail preview so it mirrors
			// what render.php + view.js build on the front end.
			var slideData = useSelect(
				function ( select ) {
					var editorSelect = select( 'core/block-editor' );
					var block = editorSelect.getBlock( clientId );
					return {
						innerBlocks: block ? block.innerBlocks : [],
						selectedClientId: editorSelect.getSelectedBlockClientId(),
					};
				},
				[ clientId ]
			);

			var innerBlocks = slideData.innerBlocks;
			var slideCount = innerBlocks.length;
			var selectBlock = useDispatch( 'core/block-editor' ).selectBlock;

			var activeIndexState = useState( 0 );
			var activeIndex = activeIndexState[ 0 ];
			var setActiveIndex = activeIndexState[ 1 ];

			useEffect(
				function () {
					var selectedIndex = -1;
					innerBlocks.forEach( function ( block, index ) {
						if ( block.clientId === slideData.selectedClientId ) {
							selectedIndex = index;
						}
					} );
					if ( selectedIndex !== -1 ) {
						setActiveIndex( selectedIndex );
					}
				},
				[ slideData.selectedClientId ]
			);

			function goToSlide( index ) {
				if ( index < 0 || index >= slideCount ) {
					return;
				}
				var targetClientId = innerBlocks[ index ].clientId;
				setActiveIndex( index );
				selectBlock( targetClientId );
				window.requestAnimationFrame( function () {
					var node = document.getElementById( 'block-' + targetClientId );
					if ( node && node.scrollIntoView ) {
						node.scrollIntoView( { behavior: 'smooth', inline: 'start', block: 'nearest' } );
					}
				} );
			}

			function renderArrows() {
				if ( ! attributes.arrowsEnabled ) {
					return null;
				}
				return el(
					Fragment,
					{},
					el(
						'button',
						{
							type: 'button',
							className: 'slider-block__arrow slider-block__arrow--prev',
							'aria-label': __( 'Previous slide', 'mokshya-blocks' ),
							disabled: activeIndex <= 0,
							onClick: function () {
								goToSlide( activeIndex - 1 );
							},
						},
						el( 'span', { className: 'slider-block__arrow-icon', 'aria-hidden': true }, '‹' )
					),
					el(
						'button',
						{
							type: 'button',
							className: 'slider-block__arrow slider-block__arrow--next',
							'aria-label': __( 'Next slide', 'mokshya-blocks' ),
							disabled: activeIndex >= slideCount - 1,
							onClick: function () {
								goToSlide( activeIndex + 1 );
							},
						},
						el( 'span', { className: 'slider-block__arrow-icon', 'aria-hidden': true }, '›' )
					)
				);
			}

			function renderAutoplayIndicator() {
				if ( ! attributes.autoplayEnabled ) {
					return null;
				}
				return el(
					'div',
					{ className: 'slider-block__autoplay-indicator', 'aria-hidden': true },
					el(
						'svg',
						{ className: 'slider-block__autoplay-ring', viewBox: '0 0 32 32', width: 28, height: 28 },
						el( 'circle', { className: 'slider-block__autoplay-ring-track', cx: 16, cy: 16, r: 13 } ),
						el( 'circle', { className: 'slider-block__autoplay-ring-fill', cx: 16, cy: 16, r: 13 } )
					)
				);
			}

			function renderPagination() {
				if ( ! attributes.paginationEnabled || 0 === slideCount ) {
					return null;
				}

				if ( 'progress' === attributes.paginationStyle ) {
					return el(
						'div',
						{ className: 'slider-block__pagination slider-block__pagination--progress', role: 'tablist' },
						el( 'div', {
							className: 'slider-block__pagination-progress-fill',
							style: { width: ( ( activeIndex + 1 ) / slideCount ) * 100 + '%' },
						} )
					);
				}

				return el(
					'div',
					{
						className: 'slider-block__pagination slider-block__pagination--' + attributes.paginationStyle,
						role: 'tablist',
					},
					innerBlocks.map( function ( block, index ) {
						return el(
							'button',
							{
								key: block.clientId,
								type: 'button',
								className: 'slider-block__pagination-dot' + ( index === activeIndex ? ' is-active' : '' ),
								role: 'tab',
								'aria-selected': index === activeIndex,
								'aria-label': ( 'numbered' === attributes.paginationStyle ? __( 'Slide ', 'mokshya-blocks' ) : __( 'Go to slide ', 'mokshya-blocks' ) ) + ( index + 1 ),
								onClick: function () {
									goToSlide( index );
								},
							},
							'numbered' === attributes.paginationStyle ? String( index + 1 ) : null
						);
					} )
				);
			}

			function renderThumbnails() {
				if ( 'thumbnail-nav' !== attributes.style || ! attributes.thumbnailsEnabled || 0 === slideCount ) {
					return null;
				}

				return el(
					'div',
					{ className: 'slider-block__thumbnails', role: 'tablist' },
					innerBlocks.map( function ( block, index ) {
						var mediaUrl = 'mokshya/slider-slide' === block.name ? block.attributes.mediaUrl : '';
						return el(
							'button',
							{
								key: block.clientId,
								type: 'button',
								className: 'slider-block__thumbnail' + ( index === activeIndex ? ' is-active' : '' ),
								role: 'tab',
								'aria-selected': index === activeIndex,
								'aria-label': __( 'Show slide ', 'mokshya-blocks' ) + ( index + 1 ),
								onClick: function () {
									goToSlide( index );
								},
							},
							mediaUrl
								? el( 'img', { src: mediaUrl, alt: '' } )
								: el( 'span', { className: 'slider-block__thumbnail-index' }, String( index + 1 ) )
						);
					} )
				);
			}

			return el(
				Fragment,
				{},
				el(
					InspectorControls,
					{},
					el(
						PanelBody,
						{ title: __( 'Layout', 'mokshya-blocks' ), initialOpen: true },
						el( SelectControl, {
							label: __( 'Style', 'mokshya-blocks' ),
							value: attributes.style,
							options: [
								{ label: __( 'Full-width', 'mokshya-blocks' ), value: 'full-width' },
								{ label: __( 'Card Peek', 'mokshya-blocks' ), value: 'card-peek' },
								{ label: __( 'Thumbnail Nav', 'mokshya-blocks' ), value: 'thumbnail-nav' },
							],
							onChange: function ( value ) {
								setAttributes( { style: value } );
							},
						} ),
						el( RangeControl, {
							label: __( 'Slides Per View', 'mokshya-blocks' ),
							help: __( 'Primarily relevant to the Card Peek style.', 'mokshya-blocks' ),
							value: attributes.slidesPerView,
							onChange: function ( value ) {
								setAttributes( { slidesPerView: value } );
							},
							min: 1,
							max: 3,
						} ),
						el( SelectControl, {
							label: __( 'Gap Between Slides', 'mokshya-blocks' ),
							value: attributes.gap,
							options: [
								{ label: __( 'Extra Small (4px)', 'mokshya-blocks' ), value: 'xs' },
								{ label: __( 'Small (8px)', 'mokshya-blocks' ), value: 'sm' },
								{ label: __( 'Medium (16px)', 'mokshya-blocks' ), value: 'md' },
								{ label: __( 'Large (24px)', 'mokshya-blocks' ), value: 'lg' },
								{ label: __( 'Extra Large (32px)', 'mokshya-blocks' ), value: 'xl' },
								{ label: __( '2X Large (48px)', 'mokshya-blocks' ), value: '2xl' },
							],
							onChange: function ( value ) {
								setAttributes( { gap: value } );
							},
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Arrows', 'mokshya-blocks' ), initialOpen: false },
						el( ToggleControl, {
							label: __( 'Show Arrows', 'mokshya-blocks' ),
							checked: attributes.arrowsEnabled,
							onChange: function ( value ) {
								setAttributes( { arrowsEnabled: value } );
							},
						} ),
						attributes.arrowsEnabled
							? el( SelectControl, {
									label: __( 'Arrow Position', 'mokshya-blocks' ),
									value: attributes.arrowsPosition,
									options: [
										{ label: __( 'Inside Edge', 'mokshya-blocks' ), value: 'inside' },
										{ label: __( 'Outside Edge', 'mokshya-blocks' ), value: 'outside' },
									],
									onChange: function ( value ) {
										setAttributes( { arrowsPosition: value } );
									},
							  } )
							: null
					),
					el(
						PanelBody,
						{ title: __( 'Pagination', 'mokshya-blocks' ), initialOpen: false },
						el( ToggleControl, {
							label: __( 'Show Pagination', 'mokshya-blocks' ),
							checked: attributes.paginationEnabled,
							onChange: function ( value ) {
								setAttributes( { paginationEnabled: value } );
							},
						} ),
						attributes.paginationEnabled
							? el( SelectControl, {
									label: __( 'Pagination Style', 'mokshya-blocks' ),
									value: attributes.paginationStyle,
									options: [
										{ label: __( 'Dots', 'mokshya-blocks' ), value: 'dots' },
										{ label: __( 'Numbered', 'mokshya-blocks' ), value: 'numbered' },
										{ label: __( 'Progress Bar', 'mokshya-blocks' ), value: 'progress' },
									],
									onChange: function ( value ) {
										setAttributes( { paginationStyle: value } );
									},
							  } )
							: null
					),
					el(
						PanelBody,
						{ title: __( 'Autoplay', 'mokshya-blocks' ), initialOpen: false },
						el( ToggleControl, {
							label: __( 'Autoplay', 'mokshya-blocks' ),
							checked: attributes.autoplayEnabled,
							onChange: function ( value ) {
								setAttributes( { autoplayEnabled: value } );
							},
						} ),
						attributes.autoplayEnabled
							? el( RangeControl, {
									label: __( 'Interval (seconds)', 'mokshya-blocks' ),
									value: attributes.autoplayInterval,
									onChange: function ( value ) {
										setAttributes( { autoplayInterval: value } );
									},
									min: 2,
									max: 30,
							  } )
							: null
					),
					'thumbnail-nav' === attributes.style
						? el(
								PanelBody,
								{ title: __( 'Thumbnails', 'mokshya-blocks' ), initialOpen: false },
								el( ToggleControl, {
									label: __( 'Show Thumbnail Strip', 'mokshya-blocks' ),
									checked: attributes.thumbnailsEnabled,
									onChange: function ( value ) {
										setAttributes( { thumbnailsEnabled: value } );
									},
								} )
						  )
						: null
				),
				el(
					'div',
					blockProps,
					el(
						'div',
						{ className: 'slider-block__viewport' },
						el(
							'div',
							{ className: 'slider-block__track' },
							el( InnerBlocks, {
								allowedBlocks: ALLOWED_BLOCKS,
								template: TEMPLATE,
								orientation: 'horizontal',
								renderAppender: InnerBlocks.ButtonBlockAppender,
							} )
						),
						renderArrows(),
						renderAutoplayIndicator()
					),
					renderPagination(),
					renderThumbnails()
				)
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
} )(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor,
	window.wp.components,
	window.wp.i18n,
	window.wp.data
);
