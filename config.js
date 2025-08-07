import { Regex } from '@companion-module/base'

const REGEX_IP_OR_HOST =
	'/^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)(.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3})$|^((([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]).)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9-]*[A-Za-z0-9]))$/'

export const ConfigFields = [
	{
		type: 'static-text',
		id: 'info',
		label: 'Information',
		width: 12,
		value: `
				<div>
					This module allows you to control a Kramer/SierraVideo Aspen Matrix Router.
					<h4>Supported Actions:</h4>
					<ul>
						<li>Route One Input to One Output</li>
						<li>Route One Input to All Outputs</li>
						<li>Set One Crosspoint</li>
					<ul/>
				</div>
			`,
	},
	{
		type: 'textinput',
		id: 'host',
		label: 'Target Host name or IP',
		width: 8,
		regex: REGEX_IP_OR_HOST,
	},
	{
		type: 'textinput',
		id: 'port',
		label: 'Target Port',
		width: 4,
		default: 10001,
		regex: Regex.PORT,
	},
	{
		type: 'number',
		id: 'inputcount',
		label: 'Input Count',
		required: true,
		width: 4,
		min: 1,
		max: 128,
		default: 16,
	},
	{
		type: 'number',
		id: 'outputcount',
		label: 'Output Count',
		required: true,
		width: 4,
		min: 1,
		max: 128,
		default: 16,
	},
	{
		type: 'number',
		id: 'levelcount',
		label: 'Level Count',
		required: true,
		width: 4,
		min: 1,
		max: 16,
		default: 1,
	},
]
