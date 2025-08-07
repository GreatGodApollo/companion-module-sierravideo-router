// The start chars for a command
const START_CHARS = '**'
// The end chars for a command
const END_CHARS = '!!'
// Connect single crosspoint
const CMD_CONNECT_CROSSPOINT = 'X'
// Connect Audio Follows Video One to One
const CMD_CONNECT_AFV_OTO = 'Y'
// Mass Connect Audio Follows Video
const CMD_CONNECT_AFV_MASS = 'Z'

export function getActionDefinitions(self) {
	return {
		one_input_to_one_output: {
			name: "Send One Input to One Output",
			options: [
				{
					type: 'number',
					id: 'input',
					label: 'Input',
					default: 1,
					min: 1, 
					max: self.config.inputcount,
				},
				{
					type: 'number',
					id: 'output',
					label: 'Output',
					default: 1,
					min: 1, 
					max: self.config.outputcount,
				}
			],
			callback: async (action) => {
				const input = action.options.input
				const output = action.options.output
				self.log('debug', 'routing ' + input + ' to ' + output)
				// Command layout: **Y in, out!!
				// ie: **X1,3!! routes input 3 to output 1
				const cmdBuf = Buffer.from(START_CHARS + CMD_CONNECT_AFV_OTO + output + ',' + input + END_CHARS)
				self.socket.send(cmdBuf)
			}
		},
		one_input_to_all_outputs: {
			name: "Send One Input to All Outputs",
			options: [
				{
					type: 'number',
					id: 'input',
					label: 'Input',
					default: 1,
					min: 1, 
					max: self.config.inputcount,
				},
			],
			callback: async (action) => {
				const input = action.options.input

				// Might be a better way to do this.
				let inputArr = Array(self.config.outputcount).fill(input)

				self.log('debug', 'routing ' + input + ' to all outputs')
				// Command layout: **Z in, in..!!
				// ie: **Z 1, 1..**
				const cmdBuf = Buffer.from(START_CHARS + CMD_CONNECT_AFV_MASS + inputArr.join(',') + END_CHARS)
				self.socket.send(cmdBuf)
			}
		},
		one_crosspoint: {
			name: "Set One Crosspoint",
			options: [
				{
					type: 'number',
					id: 'input',
					label: 'Input',
					default: 1,
					min: 1, 
					max: self.config.inputcount,
				},
				{
					type: 'number',
					id: 'output',
					label: 'Output',
					default: 1,
					min: 1, 
					max: self.config.outputcount,
				},
				{
					type: 'number',
					id: 'level',
					label: 'Level',
					default: 1,
					min: 1, 
					max: self.config.levelcount,
				}
			],
			callback: async (action) => {
				const input = action.options.input
				const output = action.options.output
				const level = action.options.level
				self.log('debug', 'routing ' + input + ' to ' + output + ' on ' + level)
				// Command layout: **X in, out, level!!
				// ie: **X1,3,1!! routes input 3 to output 1 on level 1
				const cmdBuf = Buffer.from(START_CHARS + CMD_CONNECT_CROSSPOINT + output + ',' + input + ',' + level + END_CHARS)
				self.socket.send(cmdBuf)
			}
		},
	}
}
