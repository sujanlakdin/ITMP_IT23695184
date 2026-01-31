const { test, expect } = require('@playwright/test');

const testData = [
    // --- POSITIVE FUNCTIONAL TESTS ---
    { id: 'Pos_Fun_001', input: 'Api adha muhudha balanna yamu' },
    { id: 'Pos_Fun_002', input: 'karunaakarala mata udhavvak karanna.' },
    { id: 'Pos_Fun_003', input: 'mama iyee idhan kaevee naehae, haeebaeyi badagini naehae.' },
    { id: 'Pos_Fun_004', input: 'mata Rs. 1000k oonee.' },
    { id: 'Pos_Fun_005', input: 'api iiyee english film ekak baeluvaa.' },
    { id: 'Pos_Fun_006', input: 'ela kiri machan, siraavata.' },
    { id: 'Pos_Fun_007', input: 'api iiye cafe ekata giyemu.' },
    { id: 'Pos_Fun_008', input: 'meeka 2026/12/25 venakan expired date eka  thiyenavaa.' },
    { id: 'Pos_Fun_009', input: 'vahaama methanata enna.' },
    { id: 'Pos_Fun_010', input: 'vaessa nisaa api gedhara hitiyaa.' },
    { id: 'Pos_Fun_011', input: 'magee NIC eka naethi velaa.' },
    { id: 'Pos_Fun_012', input: 'SMS ekak dhaanna' },
    { id: 'Pos_Fun_013', input: 'mata 5kg parippu oonee.' },
    { id: 'Pos_Fun_014', input: 'suba aluth avurudhak vevaa!' },
    { id: 'Pos_Fun_015', input: 'Meeke gaana kiyadha?' },
    { id: 'Pos_Fun_016', input: 'mama' },
    { id: 'Pos_Fun_017', input: 'api passee bath kamu.' },
    { id: 'Pos_Fun_018', input: 'mama heta nidhaa gannavaa' },
    { id: 'Pos_Fun_019', input: 'Adha udhaeesana idhanma Kandy valata godak thadhata vahinavaa. Maarga thadhabadhaya nisaa office yana ayata godak pramaadha venna sidhdha vunaa. Dhumriya gamanaagamana pavaa pamaa velaa thiyennee maarga kotas vala thibunu pas kadhu vaetima nisaayi. Meeka nisaa paasal yana dharuvantath godak amaaru vunaa. Ehenam dhaen ithin parissamin gedhara yanna oonee. mita amatharava, vathura pirunu paara val thiyenavaa vaahana dhaavanaya pavaath pamaa velaa thiyenavaa.' },
    { id: 'Pos_Fun_020', input: 'Mama adha Samsung phone ekak, Sony earphone ekak gaththaa.' },
    { id: 'Pos_Fun_021', input: 'oyaalaa okkoma adha enavadha?' },
    { id: 'Pos_Fun_022', input: "mata podi udhavvak karapanko." },
    { id: 'Pos_Fun_023', input: 'vahaama kaamarayata enna.' },
    { id: 'Pos_Fun_024', input: 'mama adha padam karanne naehae' },
    { id: 'Pos_Fun_025', input: 'samaavenna, mata meeka ayeth kiyala dhenna  puluvandha?' },

    // --- NEGATIVE FUNCTIONAL TESTS ---
    { id: 'Neg_Fun_001', input: 'm4m4 h3t4 y4n4v4', negative: true },
    { id: 'Neg_Fun_002', input: 'vaneka kaethayi', negative: true },
    { id: 'Neg_Fun_003', input: 'I am eating bath.', negative: true },
    { id: 'Neg_Fun_004', input: '450kmh', negative: true },
    { id: 'Neg_Fun_005', input: 'm@ m@ g#dhara', negative: true },
    { id: 'Neg_Fun_006', input: 'mamagedharayanavaadhakiyalahithuvadha', negative: true },
    { id: 'Neg_Fun_007', input: 'MAMA HETA ENNAM', negative: true },
    { id: 'Neg_Fun_008', input: 'MaMa GeDhArA yAnAvAa', negative: true },
    { id: 'Neg_Fun_009', input: 'mama meka baeluva https://www.google.com', negative: true },
    { id: 'Neg_Fun_010', input: 'kooooooohomadhaaaaa', negative: true }
];

test.describe('ITPM Assignment - Swift Translator Functional Testing', () => {
    let page;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        await page.goto('https://www.swifttranslator.com/', {
            waitUntil: 'domcontentloaded'
        });
    });

    for (const data of testData) {
        test(`${data.id}: ${data.input.substring(0, 20)}`, async () => {

            const inputArea = page.locator('textarea').first();
            const outputArea = page.locator('textarea').last();
            const clearBtn = page.locator('button:has-text("Clear")');

            await clearBtn.click();
            await page.waitForTimeout(300);

            await inputArea.pressSequentially(data.input, { delay: 40 });
            await page.waitForTimeout(2200);

            const actualValue = await outputArea.inputValue();
            console.log(`[${data.id}] Output => "${actualValue}"`);

            // ✅ POSITIVE → output SHOULD exist
            if (!data.negative) {
                expect(actualValue.trim().length).toBeGreaterThan(0);
            }
            // ❌ NEGATIVE → output SHOULD NOT exist (SOFT ASSERT)
            else {
                expect.soft(actualValue.trim().length).toBe(0);
            }
        });
    }

    // --- UI TEST ---
    test('Pos_UI_001: Clear Button resets input field', async () => {
        const inputArea = page.locator('textarea').first();
        const clearBtn = page.locator('button:has-text("Clear")');

        await inputArea.fill('Checking Clear functionality...');
        await clearBtn.click();

        await expect(inputArea).toHaveValue('');
    });
});