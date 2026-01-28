import { Email } from '@itrocks/email-address'

export class Participant
{

	constructor(
		@Email()
		email: string,
		name = ''
	) {}

}
