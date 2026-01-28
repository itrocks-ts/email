import { EmailAddress } from '@itrocks/email-address'

export class Participant
{

	constructor(
		@EmailAddress()
		email: string,
		name = ''
	) {}

}
