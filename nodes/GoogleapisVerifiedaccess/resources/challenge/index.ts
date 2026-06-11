import type { INodeProperties } from 'n8n-workflow';

export const challengeDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Challenge"
					]
				}
			},
			"options": [
				{
					"name": "Verifiedaccess Challenge Generate",
					"value": "Verifiedaccess Challenge Generate",
					"action": "Verifiedaccess Challenge Generate",
					"description": "Generates a new challenge.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/challenge:generate"
						}
					}
				},
				{
					"name": "Verifiedaccess Challenge Verify",
					"value": "Verifiedaccess Challenge Verify",
					"action": "Verifiedaccess Challenge Verify",
					"description": "Verifies the challenge response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/challenge:verify"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/challenge:generate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Challenge"
					],
					"operation": [
						"Verifiedaccess Challenge Generate"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/challenge:verify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Challenge"
					],
					"operation": [
						"Verifiedaccess Challenge Verify"
					]
				}
			}
		},
		{
			"displayName": "Challenge Response",
			"name": "challengeResponse",
			"type": "string",
			"default": "",
			"description": "Required. The generated response to the challenge, the bytes representation of SignedData.",
			"routing": {
				"send": {
					"property": "challengeResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Challenge"
					],
					"operation": [
						"Verifiedaccess Challenge Verify"
					]
				}
			}
		},
		{
			"displayName": "Expected Identity",
			"name": "expectedIdentity",
			"type": "string",
			"default": "",
			"description": "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
			"routing": {
				"send": {
					"property": "expectedIdentity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Challenge"
					],
					"operation": [
						"Verifiedaccess Challenge Verify"
					]
				}
			}
		},
];
