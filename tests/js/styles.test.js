/**
 * Style fixes: link actions look like buttons, readable hero text on solid
 * primary, consent row layout, and the admin preview stage and headings.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { baseCss } from '../../assets-src/widget/launcher';
import { widgetCss } from '../../assets-src/widget/styles';
import { formView } from '../../assets-src/widget/views/form';

const CSS = baseCss + widgetCss;

/**
 * Declarations of the rule with exactly this selector.
 *
 * @param {string} selector Selector as written in the CSS.
 * @return {string} Declarations.
 */
function rule( selector ) {
	const escaped = selector.replace( /[.*+?^${}()|[\]\\]/g, '\\$&' );
	const match = new RegExp( `(?:^|[}\\n])${ escaped }\\{([^}]*)\\}` ).exec(
		CSS
	);
	if ( ! match ) {
		throw new Error( `No CSS rule for ${ selector }` );
	}
	return match[ 1 ];
}

describe( 'link actions', () => {
	it( 'resets link colour and underline below every component rule', () => {
		expect( baseCss ).toContain(
			'.dc :where(a){color:inherit;text-decoration:none}'
		);
	} );

	it( 'chips and rows have no underline and the button box', () => {
		expect( rule( '.dc-chip' ) ).toContain( 'display:block' );
		expect( rule( '.dc-chip' ) ).toContain( 'text-decoration:none' );
		expect( rule( '.dc-row' ) ).toContain( 'display:flex' );
		expect( rule( '.dc-row' ) ).toContain( 'text-decoration:none' );
	} );

	it( 'every other link the widget renders sets its own colour and decoration', () => {
		for ( const selector of [ '.dc-cta', '.dc-link', '.dc-credit a' ] ) {
			expect( rule( selector ) ).toContain( 'text-decoration:none' );
			expect( rule( selector ) ).toMatch( /(^|;)color:/ );
		}
		// The policy link in the consent text stays underlined on purpose.
		expect( rule( '.dc-consent a' ) ).toContain(
			'text-decoration:underline'
		);
	} );
} );

describe( 'home hero', () => {
	it( 'welcome text uses the label line height and no letter spacing', () => {
		const welcome = rule( '.dc-welcome' );
		expect( welcome ).toContain( 'line-height:var(--dc-lh-label)' );
		expect( welcome ).toContain( 'letter-spacing:var(--dc-ls-label)' );
		expect( welcome ).not.toContain( '--dc-ls-wide' );
		expect( welcome ).not.toContain( '--dc-lh-greeting' );
	} );

	it( 'keeps the text on solid primary; the fade only runs in the bottom padding', () => {
		const hero = rule( '.dc-hero' );
		const padding = /padding:\d+px \d+px (\d+)px/.exec( hero );
		expect( padding ).not.toBeNull();
		expect( hero ).toContain(
			`linear-gradient(180deg,var(--dc-primary) calc(100% - ${ padding[ 1 ] }px),`
		);
	} );
} );

describe( 'consent row', () => {
	it( 'puts the checkbox beside its text in one label (grid, logical sizes)', () => {
		const label = rule( '.dc-consent .dc-consent-label' );
		expect( label ).toContain( 'display:grid' );
		expect( label ).toContain( 'grid-template-columns:auto minmax(0,1fr)' );
		expect( label ).toContain( 'align-items:start' );
		expect( label ).toContain( 'min-block-size:24px' );
		expect( label ).not.toMatch( /(left|right)/ );

		const box = rule( '.dc-field .dc-consent-label input' );
		expect( box ).toContain( 'inline-size:18px' );
		expect( box ).toContain( 'block-size:18px' );
	} );

	it( 'wraps the checkbox and the text (with the policy link) in the label', () => {
		const form = formView(
			{
				id: 'contact',
				title: 'Contact us',
				fields: [],
			},
			{
				consent: {
					text: 'I agree to be contacted.',
					policyUrl: 'https://example.com/privacy/',
					policyLabel: 'Privacy policy',
				},
				i18n: { new_tab: '(opens in a new tab)', submit: 'Send' },
				send: async () => ( {} ),
				onSuccess: () => {},
			}
		);
		const label = form.querySelector( '.dc-consent > .dc-consent-label' );
		expect( label ).not.toBeNull();

		const [ box, text ] = label.children;
		expect( box.matches( 'input[type="checkbox"][name="consent"]' ) ).toBe(
			true
		);
		expect( label.getAttribute( 'for' ) ).toBe( box.id );
		expect( text.matches( 'span.dc-consent-text' ) ).toBe( true );
		expect( text.textContent ).toBe(
			'I agree to be contacted. Privacy policy (opens in a new tab)'
		);
		expect( text.querySelector( 'a' ).getAttribute( 'href' ) ).toBe(
			'https://example.com/privacy/'
		);
		// The error stays outside the label, so it isn't part of the label text.
		expect(
			form.querySelector( '.dc-consent > .dc-error' ).closest( 'label' )
		).toBeNull();
	} );
} );

describe( 'admin styles', () => {
	const scss = readFileSync(
		join( __dirname, '../../assets-src/admin/admin.scss' ),
		'utf8'
	);

	it( 'the preview stage (the widget shadow host) is a block, not inline', () => {
		expect( scss ).toMatch(
			/\.devrivo-preview__stage \{[^}]*\bdisplay: block;/
		);
	} );

	it( 'headings focused on navigation show no outline', () => {
		expect( scss ).toContain(
			'.devrivo-admin :is(h1, h2, h3)[tabindex="-1"]:is(:focus, :focus-visible) {\n\toutline: none;\n\tbox-shadow: none;\n}'
		);
		expect( scss ).not.toMatch(
			/devrivo-(admin__title|setup__heading)[^}]*:focus-visible/
		);
	} );
} );
