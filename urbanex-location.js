(() => {
const FRANCE_PROVINCE_CANTONS = window.urbanexFranceDepartments;

const all = '__all__';
const provinceOnly = '__province__';
const key = value => String(value ?? '').trim().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s-]+/g, ' ');
const provinceKey = value => key(value) === 'zamora' ? 'zamora chinchipe' : key(value);
const aliases = new Map();
const cantonKey = value => aliases.get(key(value)) || key(value);
const cantonKeysByProvince = new Map(Object.entries(FRANCE_PROVINCE_CANTONS).map(([province, cantons]) => [provinceKey(province), new Set(cantons.map(cantonKey))]));
function read() {
    try {
        const saved = JSON.parse(localStorage.getItem('urbanex_location_selection_v1') || localStorage.getItem('urbanex_location_v1') || 'null');
        return {
            province: saved?.province || localStorage.getItem('urbanex_active_province') || all,
            city: saved?.city || localStorage.getItem('urbanex_active_location') || provinceOnly
        };
    } catch { return { province: all, city: all }; }
}
function matches(business, selection = read()) {
    if (!business) return false;
    if (!selection.province || selection.province === all) return true;
    const province = provinceKey(selection.province);
    const storedProvince = provinceKey(business.province || business.provincia);
    const city = cantonKey(business.canton || business['cantón'] || business.city || business.ciudad);
    if (storedProvince && storedProvince !== province) return false;
    if (selection.city && ![all, provinceOnly].includes(selection.city)) return city === cantonKey(selection.city);
    return Boolean(storedProvince || (city && cantonKeysByProvince.get(province)?.has(city)));
}
const addressConnectors = new Set(['a', 'al', 'con', 'de', 'del', 'e', 'el', 'en', 'entre', 'la', 'las', 'los', 'o', 'y']);
function formatAddress(value) {
    const address = String(value ?? '').trim().replace(/\s+/g, ' ')
        .replace(/(^|\s)e\/\s*/gi, '$1entre ').replace(/\bs\s*\/\s*n\b/gi, 's/n');
    return address.replace(/s\/n|[\p{L}\p{N}]+/gu, (token, offset) => {
        if (token === 's/n' || /\p{N}/u.test(token)) return token;
        const word = token.toLocaleLowerCase('fr-FR');
        if (word === 'km') return 'km';
        if (offset && addressConnectors.has(word)) return word;
        return word.charAt(0).toLocaleUpperCase('fr-FR') + word.slice(1);
    });
}
window.urbanexLocation = { matches, read, formatAddress };
})();
