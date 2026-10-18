window.fileEquinoxAuth = null
window.fileEquinoxFirebaseError = ''

const config = window.fileEquinoxFirebaseConfig
const requiredConfig = ['apiKey', 'authDomain', 'projectId', 'appId']

if (!window.firebase) {
	window.fileEquinoxFirebaseError = 'Could not load the Firebase SDK.'
} else if (
	!config ||
	requiredConfig.some((key) => !config[key] || !config[key].trim())
) {
	window.fileEquinoxFirebaseError =
		'Add your Firebase web app settings to firebase-config.js.'
} else {
	try {
		const app = window.firebase.apps.length
			? window.firebase.app()
			: window.firebase.initializeApp(config)
		window.fileEquinoxAuth = window.firebase.auth(app)
	} catch (error) {
		window.fileEquinoxFirebaseError = 'Firebase could not be initialized.'
		console.error(error)
	}
}