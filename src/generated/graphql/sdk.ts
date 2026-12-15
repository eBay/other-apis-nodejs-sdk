// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { GraphQLClient, type RequestOptions } from 'graphql-request';
import { gql } from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** This enumerated type contains a list of ISO 3166 standard two-letter codes that represent countries around the world. */
export type CountryAlpha2Code =
  /** Andorra. */
  | 'AD'
  /** United Arab Emirates. */
  | 'AE'
  /** Afghanistan. */
  | 'AF'
  /** Antigua and Barbuda. */
  | 'AG'
  /** Anguilla. */
  | 'AI'
  /** Albania. */
  | 'AL'
  /** Armenia. */
  | 'AM'
  /** Angola. */
  | 'AO'
  /** Antarctica. */
  | 'AQ'
  /** Argentina. */
  | 'AR'
  /** American Samoa. */
  | 'AS'
  /** Austria. */
  | 'AT'
  /** Australia. */
  | 'AU'
  /** Aruba. */
  | 'AW'
  /** Aland Islands. */
  | 'AX'
  /** Azerbaijan. */
  | 'AZ'
  /** Bosnia and Herzegovina. */
  | 'BA'
  /** Barbados. */
  | 'BB'
  /** Bangladesh. */
  | 'BD'
  /** Belgium. */
  | 'BE'
  /** Burkina Faso. */
  | 'BF'
  /** Bulgaria. */
  | 'BG'
  /** Bahrain. */
  | 'BH'
  /** Burundi. */
  | 'BI'
  /** Benin. */
  | 'BJ'
  /** Burundi. */
  | 'BL'
  /** Bermuda. */
  | 'BM'
  /** Brunei Darussalam. */
  | 'BN'
  /** Bolivia. */
  | 'BO'
  /** Bonaire, Sint Eustatius and Saba. */
  | 'BQ'
  /** Brazil. */
  | 'BR'
  /** Bahamas. */
  | 'BS'
  /** Bhutan. */
  | 'BT'
  /** Bouvet Island. */
  | 'BV'
  /** Botswana. */
  | 'BW'
  /** Belarus. */
  | 'BY'
  /** Belize. */
  | 'BZ'
  /** Canada. */
  | 'CA'
  /** Cocos (Keeling) Islands. */
  | 'CC'
  /** Congo, The Democratic Republic of the. */
  | 'CD'
  /** Central African Republic. */
  | 'CF'
  /** Congo. */
  | 'CG'
  /** Switzerland. */
  | 'CH'
  /** Cote d'Ivoire. */
  | 'CI'
  /** Cook Islands. */
  | 'CK'
  /** Chile. */
  | 'CL'
  /** Cameroon. */
  | 'CM'
  /** China. */
  | 'CN'
  /** Colombia. */
  | 'CO'
  /** Costa Rica. */
  | 'CR'
  /** Cape Verde. */
  | 'CV'
  /** Curaçao. */
  | 'CW'
  /** Christmas Island. */
  | 'CX'
  /** Cyprus. */
  | 'CY'
  /** Czech Republic. */
  | 'CZ'
  /** Germany. */
  | 'DE'
  /** Djibouti. */
  | 'DJ'
  /** Denmark. */
  | 'DK'
  /** Dominica. */
  | 'DM'
  /** Dominican Republic. */
  | 'DO'
  /** Algeria. */
  | 'DZ'
  /** Ecuador. */
  | 'EC'
  /** Estonia. */
  | 'EE'
  /** Egypt. */
  | 'EG'
  /** Western Sahara. */
  | 'EH'
  /** Eritrea. */
  | 'ER'
  /** Spain. */
  | 'ES'
  /** Ethiopia. */
  | 'ET'
  /** Finland. */
  | 'FI'
  /** Fiji. */
  | 'FJ'
  /** Falkland Islands (Malvinas). */
  | 'FK'
  /** Federated States of Micronesia. */
  | 'FM'
  /** Faroe Islands. */
  | 'FO'
  /** France. */
  | 'FR'
  /** Gabon. */
  | 'GA'
  /** United Kingdom. */
  | 'GB'
  /** Grenada. */
  | 'GD'
  /** Georgia. */
  | 'GE'
  /** French Guiana. */
  | 'GF'
  /** Guernsey. */
  | 'GG'
  /** Ghana. */
  | 'GH'
  /** Gibraltar. */
  | 'GI'
  /** Greenland. */
  | 'GL'
  /** Gambia. */
  | 'GM'
  /** Guinea. */
  | 'GN'
  /** Guadeloupe. */
  | 'GP'
  /** Equatorial Guinea. */
  | 'GQ'
  /** Greece. */
  | 'GR'
  /** South Georgia and the South Sandwich Islands. */
  | 'GS'
  /** Guatemala. */
  | 'GT'
  /** Guam. */
  | 'GU'
  /** Guinea-Bissau. */
  | 'GW'
  /** Guyana. */
  | 'GY'
  /** Hong Kong. */
  | 'HK'
  /** Heard Island and McDonald Islands. */
  | 'HM'
  /** Honduras. */
  | 'HN'
  /** Croatia. */
  | 'HR'
  /** Haiti. */
  | 'HT'
  /** Hungary. */
  | 'HU'
  /** Indonesia. */
  | 'ID'
  /** Ireland. */
  | 'IE'
  /** Israel. */
  | 'IL'
  /** Isle of Man. */
  | 'IM'
  /** India. */
  | 'IN'
  /** British Indian Ocean Territory. */
  | 'IO'
  /** Iraq. */
  | 'IQ'
  /** Iceland. */
  | 'IS'
  /** Italy. */
  | 'IT'
  /** Jersey. */
  | 'JE'
  /** Jamaica. */
  | 'JM'
  /** Jordan. */
  | 'JO'
  /** Japan. */
  | 'JP'
  /** Kenya. */
  | 'KE'
  /** Kyrgyzstan. */
  | 'KG'
  /** Cambodia. */
  | 'KH'
  /** Kiribati. */
  | 'KI'
  /** Comoros. */
  | 'KM'
  /** Saint Kitts and Nevis. */
  | 'KN'
  /** Republic of Korea. */
  | 'KR'
  /** Kuwait. */
  | 'KW'
  /** Cayman Islands. */
  | 'KY'
  /** Kazakhstan. */
  | 'KZ'
  /** Lao People's Democratic Republic. */
  | 'LA'
  /** Lebanon. */
  | 'LB'
  /** Saint Lucia. */
  | 'LC'
  /** Liechtenstein. */
  | 'LI'
  /** Sri Lanka. */
  | 'LK'
  /** Liberia. */
  | 'LR'
  /** Lesotho. */
  | 'LS'
  /** Lithuania. */
  | 'LT'
  /** Luxembourg. */
  | 'LU'
  /** Latvia. */
  | 'LV'
  /** Libyan Arab Jamahiriya. */
  | 'LY'
  /** Morocco. */
  | 'MA'
  /** Monaco. */
  | 'MC'
  /** Republic of Moldova. */
  | 'MD'
  /** Montenegro. */
  | 'ME'
  /** SAINT MARTIN */
  | 'MF'
  /** Madagascar. */
  | 'MG'
  /** Marshall Islands. */
  | 'MH'
  /** The Former Yugoslav Republic of Macedonia. */
  | 'MK'
  /** Mali. */
  | 'ML'
  /** Myanmar. */
  | 'MM'
  /** Mongolia. */
  | 'MN'
  /** Macao. */
  | 'MO'
  /** Northern Mariana Islands. */
  | 'MP'
  /** Martinique. */
  | 'MQ'
  /** Mauritania. */
  | 'MR'
  /** Montserrat. */
  | 'MS'
  /** Malta. */
  | 'MT'
  /** Mauritius. */
  | 'MU'
  /** Maldives. */
  | 'MV'
  /** Malawi. */
  | 'MW'
  /** Mexico. */
  | 'MX'
  /** Malaysia. */
  | 'MY'
  /** Mozambique. */
  | 'MZ'
  /** Namibia. */
  | 'NA'
  /** New Caledonia. */
  | 'NC'
  /** Niger. */
  | 'NE'
  /** Norfolk Island. */
  | 'NF'
  /** Nigeria. */
  | 'NG'
  /** Nicaragua. */
  | 'NI'
  /** Netherlands. */
  | 'NL'
  /** Norway. */
  | 'NO'
  /** Nepal. */
  | 'NP'
  /** Nauru. */
  | 'NR'
  /** Niue. */
  | 'NU'
  /** New Zealand. */
  | 'NZ'
  /** Oman. */
  | 'OM'
  /** Panama. */
  | 'PA'
  /** Peru. */
  | 'PE'
  /** French Polynesia. Includes Tahiti. */
  | 'PF'
  /** Papua New Guinea. */
  | 'PG'
  /** Philippines. */
  | 'PH'
  /** Pakistan. */
  | 'PK'
  /** Poland. */
  | 'PL'
  /** Saint Pierre and Miquelon. */
  | 'PM'
  /** Pitcairn. */
  | 'PN'
  /** Puerto Rico. */
  | 'PR'
  /** Palestinian territory, Occupied. */
  | 'PS'
  /** Portugal. */
  | 'PT'
  /** Palau. */
  | 'PW'
  /** Paraguay. */
  | 'PY'
  /** Qatar. */
  | 'QA'
  /** Reunion. */
  | 'RE'
  /** Romania. */
  | 'RO'
  /** Serbia. */
  | 'RS'
  /** Russian Federation. */
  | 'RU'
  /** Rwanda. */
  | 'RW'
  /** Saudi Arabia. */
  | 'SA'
  /** Solomon Islands. */
  | 'SB'
  /** Seychelles. */
  | 'SC'
  /** Sweden. */
  | 'SE'
  /** Singapore. */
  | 'SG'
  /** Saint Helena. */
  | 'SH'
  /** Slovenia. */
  | 'SI'
  /** Svalbard and Jan Mayen. */
  | 'SJ'
  /** Slovakia. */
  | 'SK'
  /** Sierra Leone. */
  | 'SL'
  /** San Marino. */
  | 'SM'
  /** Senegal. */
  | 'SN'
  /** Somalia. */
  | 'SO'
  /** Suriname. */
  | 'SR'
  /** Sao Tome and Principe. */
  | 'ST'
  /** El Salvador. */
  | 'SV'
  /** Sint Maarten. */
  | 'SX'
  /** Swaziland. */
  | 'SZ'
  /** Turks and Caicos Islands. */
  | 'TC'
  /** Chad. */
  | 'TD'
  /** French Southern Territories. */
  | 'TF'
  /** Togo. */
  | 'TG'
  /** Thailand. */
  | 'TH'
  /** Tajikistan. */
  | 'TJ'
  /** Tokelau. */
  | 'TK'
  /** Tokelau. */
  | 'TL'
  /** Turkmenistan. */
  | 'TM'
  /** Tunisia. */
  | 'TN'
  /** Tonga. */
  | 'TO'
  /** Turkey. */
  | 'TR'
  /** Trinidad and Tobago. */
  | 'TT'
  /** Tuvalu. */
  | 'TV'
  /** Taiwan, Province of China. */
  | 'TW'
  /** Tanzania, United Republic of. */
  | 'TZ'
  /** Ukraine. */
  | 'UA'
  /** Uganda. */
  | 'UG'
  /** United States Minor Outlying Islands. */
  | 'UM'
  /** United States. */
  | 'US'
  /** Uruguay. */
  | 'UY'
  /** Uzbekistan. */
  | 'UZ'
  /** Holy See (Vatican City state). */
  | 'VA'
  /** Saint Vincent and the Grenadines. */
  | 'VC'
  /** Venezuela. */
  | 'VE'
  /** Virgin Islands, British. */
  | 'VG'
  /** Virgin Islands, U.S. */
  | 'VI'
  /** Vietnam. */
  | 'VN'
  /** Vanuatu. */
  | 'VU'
  /** Wallis and Futuna. */
  | 'WF'
  /** Samoa. */
  | 'WS'
  /** Yemen. */
  | 'YE'
  /** Mayotte. */
  | 'YT'
  /** South Africa. */
  | 'ZA'
  /** Zambia. */
  | 'ZM'
  /** Zimbabwe. */
  | 'ZW';

/** This enumerated type contains the values that indicate which eBay marketplace that the user created their eBay account. */
export type UserRegistrationMarketplace =
  /** This enumeration value indicates the applicable marketplace is eBay Austria. */
  | 'EBAY_AT'
  /** This enumeration value indicates the applicable marketplace is eBay Australia. */
  | 'EBAY_AU'
  /** This enumeration value indicates the applicable marketplace is eBay Belgium. */
  | 'EBAY_BE'
  /** This enumeration value indicates the applicable marketplace is eBay Belgium (Dutch). */
  | 'EBAY_BENL'
  /** This enumeration value indicates the applicable marketplace is eBay Canada. */
  | 'EBAY_CA'
  /** This enumeration value indicates the applicable marketplace is eBay Switzerland. */
  | 'EBAY_CH'
  /** This enumeration value indicates the applicable marketplace is eBay Germany. */
  | 'EBAY_DE'
  /** This enumeration value indicates the applicable marketplace is eBay Spain. */
  | 'EBAY_ES'
  /** This enumeration value indicates the applicable marketplace is eBay France. */
  | 'EBAY_FR'
  /** This enumeration value indicates the applicable marketplace is eBay UK. */
  | 'EBAY_GB'
  /** This enumeration value indicates the applicable marketplace is eBay Hong Kong. */
  | 'EBAY_HK'
  /** This enumeration value indicates the applicable marketplace is eBay Ireland. */
  | 'EBAY_IE'
  /** This enumeration value indicates the applicable marketplace is eBay Italy. */
  | 'EBAY_IT'
  /** This enumeration value indicates the applicable marketplace is eBay Malaysia. */
  | 'EBAY_MY'
  /** This enumeration value indicates the applicable marketplace is eBay Netherlands. */
  | 'EBAY_NL'
  /** This enumeration value indicates the applicable marketplace is eBay Philippines. */
  | 'EBAY_PH'
  /** This enumeration value indicates the applicable marketplace is eBay Poland. */
  | 'EBAY_PL'
  /** This enumeration value indicates the applicable marketplace is eBay Singapore. */
  | 'EBAY_SG'
  /** This enumeration value indicates the applicable marketplace is eBay Taiwan. */
  | 'EBAY_TW'
  /** This enumeration value indicates the applicable marketplace is eBay US. */
  | 'EBAY_US';

export type UserQueryVariables = Exact<{ [key: string]: never; }>;


export type UserQuery = { user: { username: string | null, userIdLastChangedAt: string | null, userIdChanged: boolean | null, userId: string, userCreatedAt: string | null, registrationMarketPlace: UserRegistrationMarketplace | null, newUser: boolean | null, individualIdentityProfile: { email: string | null, lastName: string | null, firstName: string | null, middleName: string | null, primaryPhone: { dialCode: string | null, countryCode: CountryAlpha2Code | null, phoneNumber: string | null, phoneNumberType: string | null } | null, profileAddress: { addressLine1: string | null, addressLine2: string | null, city: string | null, countryCode: CountryAlpha2Code | null, postalCode: string | null, stateOrProvince: string | null } | null } | null } | null };


export const UserDocument = gql`
    query User {
  user {
    username
    userIdLastChangedAt
    userIdChanged
    userId
    userCreatedAt
    registrationMarketPlace
    newUser
    individualIdentityProfile {
      email
      lastName
      firstName
      middleName
      primaryPhone {
        dialCode
        countryCode
        phoneNumber
        phoneNumberType
      }
      profileAddress {
        addressLine1
        addressLine2
        city
        countryCode
        postalCode
        stateOrProvince
      }
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    User(variables?: UserQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UserQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UserQuery>({ document: UserDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'User', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;