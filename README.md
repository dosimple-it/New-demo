# Dhyven Solutions - 3D static website

## GitHub Pages-ல் host செய்ய
1. GitHub-ல் புதிய **Public** repository உருவாக்கவும்.
2. **Add file > Upload files** மூலம் இந்த folder-ன் உள்ளே உள்ள எல்லா files-ஐயும் upload செய்து Commit செய்யவும் (index.html root-ல் இருக்க வேண்டும்).
3. **Settings > Pages > Source: Deploy from a branch > main / (root) > Save**.
4. சில நிமிடங்களில் `https://<username>.github.io/<repository>/` live ஆகும்.

Custom domain: Settings > Pages > Custom domain-ல் www.dhyvensolutions.in கொடுத்து, DNS-ல் `www` CNAME record-ஐ `<username>.github.io` ஆக மாற்றவும்.
புதிய site-ஐ github.io link-ல் சரிபார்த்த பிறகே DNS மாற்றவும்.

## Client சேர்க்க
`clients.js` file-ஐ திறந்து ஒரு line-ஐ copy செய்து பெயர், logo file, website மாற்றவும்.
