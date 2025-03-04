# MDBK Assign Customer to Support Case

## Overview

The "MDBK Assign Customer to Support Case" script is a NetSuite SuiteScript 2.1 Map/Reduce script designed to automate the process of assigning Anonymous Support Cases to the correct Customer records. This script searches for Support Cases assigned to an "Anonymous" Customer record, attempts to find a Customer record with a matching email address, and if found, associates the Support Case with that Customer. If a matching Customer record is not found, the Support Case remains unmodified.

## Features

- Searches for Support Cases assigned to an "Anonymous" Customer record (configured via script parameter).
- Matches Support Cases to Customer records based on email addresses.
- Updates the Support Case to associate it with the correct Customer record.
- Leaves Support Cases unmodified if no matching Customer record is found.

## Script Deployment Parameters

The script requires the following deployment parameter:

- ID: `custscript_anonymous_customer_id` | Type: `List/Record` | List/Record: `Customer`

## Usage

1. Save the script file (`mdbk_assign_customer_supportcase.js`) in your NetSuite File Cabinet.
2. Create a new Map/Reduce Script record in NetSuite and upload the script file.
3. Create the required script parameter.
4. In the script deployment, set the created parameter to your "Anonymous" customer record.
5. Deploy the script.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request with any improvements or bug fixes.