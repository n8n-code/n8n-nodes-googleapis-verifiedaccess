import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { challengeDescription } from './resources/challenge';

export class GoogleapisVerifiedaccess implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Verifiedaccess',
		name: 'N8nDevGoogleapisVerifiedaccess',
		icon: { light: 'file:./googleapis-verifiedaccess.png', dark: 'file:./googleapis-verifiedaccess.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'API for Verified Access extension credential verification for Chrome devices on enterprise networks.',
		defaults: { name: 'Googleapis Verifiedaccess' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisVerifiedaccessApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Challenge",
					"value": "Challenge",
					"description": ""
				}
			],
			"default": ""
		},
		...challengeDescription
		],
	};
}
