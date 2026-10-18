const auth = window.fileEquinoxAuth
const identity = document.getElementById('account-identity')
const toggleButton = document.getElementById('account-toggle')
const signOutButton = document.getElementById('account-signout')
const accountForm = document.getElementById('account-form')
const createAccountButton = document.getElementById('account-create')
const accountMessage = document.getElementById('account-message')
const emailInput = document.getElementById('account-email')
const passwordInput = document.getElementById('account-password')

function showMessage(message) {
	accountMessage.textContent = message
}

function describeAuthError(error) {
	const messages = {
		'auth/email-already-in-use': 'An account already uses that email.',
		'auth/invalid-credential': 'Email or password is incorrect.',
		'auth/invalid-email': 'Enter a valid email address.',
		'auth/network-request-failed': 'Firebase is unreachable. Check your connection.',
		'auth/operation-not-allowed': 'Enable Email/Password sign-in in Firebase.',
		'auth/weak-password': 'Choose a stronger password.',
	}

	return messages[error.code] || 'The account request could not be completed.'
}

function setBusy(isBusy) {
	accountForm.querySelectorAll('button').forEach((button) => {
		button.disabled = isBusy
	})
	signOutButton.disabled = isBusy
}

if (!auth) {
	showMessage(window.fileEquinoxFirebaseError || 'Accounts are unavailable.')
	toggleButton.disabled = true
} else {
	auth.onAuthStateChanged((user) => {
		identity.textContent = user
			? user.displayName || user.email || 'Signed in'
			: 'Not signed in'
		toggleButton.hidden = Boolean(user)
		signOutButton.hidden = !user
		accountForm.hidden = true
		accountForm.reset()
		showMessage('')
	})

	toggleButton.addEventListener('click', () => {
		accountForm.hidden = !accountForm.hidden
		if (!accountForm.hidden) emailInput.focus()
	})

	accountForm.addEventListener('submit', async (event) => {
		event.preventDefault()
		setBusy(true)
		showMessage('')
		try {
			await auth.signInWithEmailAndPassword(
				emailInput.value.trim(),
				passwordInput.value
			)
		} catch (error) {
			showMessage(describeAuthError(error))
		} finally {
			setBusy(false)
		}
	})

	createAccountButton.addEventListener('click', async () => {
		if (!accountForm.reportValidity()) return
		setBusy(true)
		showMessage('')
		try {
			await auth.createUserWithEmailAndPassword(
				emailInput.value.trim(),
				passwordInput.value
			)
		} catch (error) {
			showMessage(describeAuthError(error))
		} finally {
			setBusy(false)
		}
	})

	signOutButton.addEventListener('click', async () => {
		signOutButton.disabled = true
		try {
			await auth.signOut()
		} catch (error) {
			showMessage('Could not sign out. Try again.')
			signOutButton.disabled = false
		}
	})
}