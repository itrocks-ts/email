import { Attachment }  from './attachment'
import { Participant } from './participant'

export class Email
{

	attachments:     Attachment[] = []
	blindCopyTo:     Participant[] = []
	copyTo:          Participant[] = []
	date:            Date = new Date()
	from!:           Participant
	headers:         Record<string, string> = {}
	html:            string = ''
	messageId:       string = ''
	replyTo?:        Participant
	returnPath?:     Participant
	serverMessageId: string = ''
	subject:         string = ''
	text:            string = ''
	to:              Participant[] = []

	constructor(init: Partial<Email> = {})
	{
		Object.assign(this, init)
	}

}

export { Attachment, Participant }
