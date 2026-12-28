import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'b055bded31a74448b9bcdf7532f3e40c'
                    }
                    'button-check': {
                        table: 'sys_script'
                        id: 'fbd677008a864b76af950da847dc52be'
                    }
                    'button-check-script': {
                        table: 'sys_script_client'
                        id: '2eb4530008214c93bc7ea49d6d23ec89'
                    }
                    'button-copy-rule': {
                        table: 'sys_script'
                        id: 'fb1e8d71d6724b7a95d7522e576be1ab'
                    }
                    'button-copy-rule-display': {
                        table: 'sys_script'
                        id: '6766e620d2994038b11f825222d40c61'
                    }
                    'button-create': {
                        table: 'sys_security_acl'
                        id: '53b6300a396d4d57bbc8a564d84f6eae'
                    }
                    'button-delete': {
                        table: 'sys_security_acl'
                        id: 'f5860e0d1a5b4317aaae825b50a7efa7'
                    }
                    'button-read': {
                        table: 'sys_security_acl'
                        id: 'f3c1e732435f4bddbc7947e28ecbcb83'
                    }
                    'button-resync': {
                        table: 'sys_script'
                        id: 'dd489a014d3943ee8384d2f46f7f0112'
                    }
                    'button-write': {
                        table: 'sys_security_acl'
                        id: 'dc87c8b6228742f5b5189832469eff34'
                    }
                    'field_action-check': {
                        table: 'sys_script'
                        id: 'b894b802fae74477b205f511ee78304b'
                    }
                    'field_action-copy-rule': {
                        table: 'sys_script'
                        id: 'de2e88c73fef438298dc6face3ed7824'
                    }
                    'field_action-copy-rule-display': {
                        table: 'sys_script'
                        id: '70025db21f7c477daa1af0d4ee5352a6'
                    }
                    'field_action-create': {
                        table: 'sys_security_acl'
                        id: '88721bb9f68b4ca681419fa901e39355'
                    }
                    'field_action-delete': {
                        table: 'sys_security_acl'
                        id: '414a344a11c74f33ad8fa2cc8a4e19f8'
                    }
                    'field_action-read': {
                        table: 'sys_security_acl'
                        id: '380a822c69df4d76a2bc708de61ff253'
                    }
                    'field_action-resync': {
                        table: 'sys_script'
                        id: 'e6e0fe9a3f18435a8c50efabcb8cecbc'
                    }
                    'field_action-write': {
                        table: 'sys_security_acl'
                        id: 'bd04fe9103a246a882a965f4426ed896'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: 'fddaab5999fe4b56aa96f55426903a66'
                    }
                    'module-generated': {
                        table: 'sys_app_module'
                        id: '610a1f9bab6240058075a4c17611909e'
                    }
                    'module-new-rule': {
                        table: 'sys_app_module'
                        id: 'bda07afdbf2b4773bacc052857c18ad5'
                    }
                    'module-rules': {
                        table: 'sys_app_module'
                        id: '7f018d036ecf418497d177e6c933653a'
                    }
                    'module-template': {
                        table: 'sys_app_module'
                        id: 'd197686f7d2c439c931a8ef71fc854ab'
                    }
                    'module-transfer': {
                        table: 'sys_app_module'
                        id: '3f5f25cd0eee43f9a381fdc530dbaea6'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'c73eb905d2754479b2a9e8f9e7c5ebb8'
                    }
                    PopupRuleAdmin: {
                        table: 'sys_script_include'
                        id: '5469b88a668045ccbc3d1a68477ff902'
                    }
                    'PopupRuleAdmin-execute': {
                        table: 'sys_security_acl'
                        id: '6ae6b07afe3e4ae1aef52a6117367541'
                    }
                    PopupRuleAjax: {
                        table: 'sys_script_include'
                        id: 'eb546cbfa4e54854a4759fc0136a8396'
                    }
                    'PopupRuleAjax-execute': {
                        table: 'sys_security_acl'
                        id: 'ef30638f8cac428fad5ba72b7304b686'
                    }
                    PopupRuleGenerator: {
                        table: 'sys_script_include'
                        id: 'b23ae56365e9475d8170b069cb88e386'
                    }
                    PopupRuleTemplates: {
                        table: 'sys_script_include'
                        id: '24e6f470f5834828b6caf5d92c8d6eeb'
                    }
                    PopupRuleTransfer: {
                        table: 'sys_script_include'
                        id: 'd9ae2b1effcf455eaa196a5b197c45b0'
                    }
                    'priv-api-roles': {
                        table: 'sys_scope_privilege'
                        id: '069be3f737854155a0732cb057a98a20'
                    }
                    'priv-api-tables': {
                        table: 'sys_scope_privilege'
                        id: 'b5d3793c12d34785be61206baf165752'
                    }
                    'priv-catitem-canview': {
                        table: 'sys_scope_privilege'
                        id: '7744cc94503a4f569b5af8faf81a0f94'
                    }
                    'priv-element': {
                        table: 'sys_scope_privilege'
                        id: 'd5eef1c922e84acf9c81d428ee057d58'
                    }
                    'priv-eval-put': {
                        table: 'sys_scope_privilege'
                        id: '78b06a3d161a4197827f9b43dd5e8a68'
                    }
                    'priv-eval-run': {
                        table: 'sys_scope_privilege'
                        id: 'b703d2cc998640658004cc86135440ff'
                    }
                    'priv-gr-deleterecord': {
                        table: 'sys_scope_privilege'
                        id: 'd5b17651454a4bda8f05ebed06f30d79'
                    }
                    'priv-gr-insert': {
                        table: 'sys_scope_privilege'
                        id: '203839cfacb5428d969c44a2de7a6ae1'
                    }
                    'priv-gr-newrecord': {
                        table: 'sys_scope_privilege'
                        id: 'c4c7b54f33984785a800ea16f6be1261'
                    }
                    'priv-gr-setvalue': {
                        table: 'sys_scope_privilege'
                        id: '35e84d3221114428b1d6ffebe816fb81'
                    }
                    'priv-gr-setworkflow': {
                        table: 'sys_scope_privilege'
                        id: '3a210d45dfa84d1fb98e49b05e7e9c95'
                    }
                    'priv-gr-update': {
                        table: 'sys_scope_privilege'
                        id: '018feb6d9a554d2aa0dfd926a0d5fd9c'
                    }
                    'priv-read-cat-item': {
                        table: 'sys_scope_privilege'
                        id: '5b1f721b2ba84462999266563c95d5ac'
                    }
                    'priv-read-catalog-script': {
                        table: 'sys_scope_privilege'
                        id: '73fc85a83ea644a49aa7fbbfdcd347dc'
                    }
                    'priv-read-client-script': {
                        table: 'sys_scope_privilege'
                        id: '3fcb98a948b846688515d4eb7aabce0a'
                    }
                    'priv-read-dictionary': {
                        table: 'sys_scope_privilege'
                        id: '9e33112f627c4d9487da1b09d5ae8fc4'
                    }
                    'priv-read-incident': {
                        table: 'sys_scope_privilege'
                        id: '4dc7259e5c324511b1ffaef82d64e792'
                    }
                    'priv-read-script-include': {
                        table: 'sys_scope_privilege'
                        id: '988a5d12a66340b69ec258938f0d526c'
                    }
                    'priv-read-variable': {
                        table: 'sys_scope_privilege'
                        id: '1322ac4f7f4d4bbda531b4719db358ed'
                    }
                    'priv-writer': {
                        table: 'sys_scope_privilege'
                        id: 'e1f57c1a5a2a438f97ebc200b776c6af'
                    }
                    'rule-buttons-note': {
                        table: 'sys_ui_annotation'
                        id: 'afc5b7ea213f49448e09710e5e10b312'
                    }
                    'rule-check-scripts': {
                        table: 'sys_script_client'
                        id: '1f453e162c6a44c3b1ce335b8cd0311f'
                    }
                    'rule-create': {
                        table: 'sys_security_acl'
                        id: '9b51c00d5efe42cebd228f79d02492aa'
                    }
                    'rule-delete': {
                        table: 'sys_security_acl'
                        id: '0ce2db8f0d3a43618b6096ccd9588548'
                    }
                    'rule-from-template': {
                        table: 'sys_ui_action'
                        id: 'e53ad91f1cf5435492b16d469fc93772'
                    }
                    'rule-generate': {
                        table: 'sys_script'
                        id: '9dda901261084c2c9f7b83509603f7b6'
                    }
                    'rule-inactive-note': {
                        table: 'sys_script_client'
                        id: '90528332e1b14d80a4ed873492d3fb6c'
                    }
                    'rule-intro': {
                        table: 'sys_ui_annotation'
                        id: '5f90cce3879340c5a17194c2d2af7b36'
                    }
                    'rule-preview': {
                        table: 'sys_ui_action'
                        id: '64de282bcb5741c580fea58f8f028077'
                    }
                    'rule-read': {
                        table: 'sys_security_acl'
                        id: '9d2d31c0301a44db94afea1071f93d53'
                    }
                    'rule-related-buttons': {
                        table: 'sys_ui_related_list_entry'
                        id: '8ef7ceb7d66e4a5c8d93d148170f9a0e'
                    }
                    'rule-related-field-actions': {
                        table: 'sys_ui_related_list_entry'
                        id: '843de81582ff4bb6b2bb17eab79a38d1'
                    }
                    'rule-related-lists': {
                        table: 'sys_ui_related_list'
                        id: '37855ee1ad1a405c84e8a39c34994936'
                    }
                    'rule-remove': {
                        table: 'sys_script'
                        id: 'cbee3872f35a4c3eb91c03731d05d32b'
                    }
                    'rule-transfer': {
                        table: 'sys_ui_action'
                        id: '71fbfb3c98fe462ca974a6685815018c'
                    }
                    'rule-write': {
                        table: 'sys_security_acl'
                        id: '167629f10bb6410091a34b27399b914e'
                    }
                    'templates-page-read': {
                        table: 'sys_security_acl'
                        id: 'bcdc1b0bc20046f9b55210aa88a3a6a2'
                    }
                    'transfer-page-read': {
                        table: 'sys_security_acl'
                        id: '3795915cf0e14aa8abf5e219c34fe307'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '020d84c2b0484d83ab5a5b81a266a062'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '0277b87ae3fb4665b22770d3b6b1a8be'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: onChange field (table)'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '03bbde8ff55348de9911225f2412b69b'
                        key: {
                            endpoint: 'x_2363005_spp_templates.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '040c2b45e67d40e7b66f63fe08de39d3'
                        key: {
                            sys_security_acl: '414a344a11c74f33ad8fa2cc8a4e19f8'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0504ef90980342d9bdb5c9684491bc98'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                            value: 'warning'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '052a40015ecc44599bc15c8ba4ca752a'
                        key: {
                            sys_ui_section: {
                                id: '3a1e661ca7604a6ea72e00e6496c3781'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'When to show'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'values'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '05a097205e25475f89281f4ccd2b2395'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: save the reply in a field'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '05bcb14d21494e5793c86f5801041a28'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                            value: 'primary'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '062b334217ed4a6295d2f157edfa3268'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '072ac792571e423a8b5c1a5808b5807e'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'applies_to'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0769f1cb23fd464c8c8e864c0016246d'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '078cd19684e84f22aa410cc01e6a609c'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'applies_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '07b78d0d69cd4c4eb8364bfce1a1602f'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'applies_to'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '07ccbbc3110e4f5e9954cc2f380097d7'
                        key: {
                            ui_policy: {
                                id: '728f0356ea79421982467274c24e6ccb'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: typed reply'
                                }
                            }
                            field: 'reply_label'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '08b015d3064544cebacba26581938dc4'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'set_value'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0913ad004f264a75a0458e4129715193'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09da6d5709fc40e3b77dda09e63a57cc'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'field'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0a53da3a47a8448ab78bb6fa969d66a0'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'revert_value'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0b839e2bd113408084958e1bfc4f59b8'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ui_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c6e230601a14d92a4132bd335c04abd'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '0c90dd465e994e9db91426b01fece110'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: onChange variable (catalog item)'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c99cbc4507a4cc8ab5012e4987d6b6d'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'condition_script'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '0ca05bbd17df4fe08105b6aff782650c'
                        key: {
                            ui_policy: {
                                id: 'bf76fb3572524fd58440c5c6d3e4810e'
                                key: {
                                    table: 'x_2363005_spp_field_action'
                                    short_description: 'Popup Rule Field Action: field or variable'
                                }
                            }
                            field: 'field'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0cfe16218c424057acb2e034e43c0092'
                        key: {
                            list_id: {
                                id: 'fe2b69d024e8491986d2d622b5b19d94'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'style'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0d9107cf84a642f5981ad266663d491b'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'read_only'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0de424cc529647b8980e5f8c0dadc9a4'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'clear_value'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ecd718dab1a4e448a1ae61a72795373'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'visible'
                            value: 'ignore'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '10d49dfd08e64868923054a28414bbeb'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'generated_catalog_script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '10fd18be20ca46729e5816d40ed43b73'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'type'
                            value: 'onLoad'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '111909f2a68d458a9d626ae6e15c0f04'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'variable_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '11603b7696e64c36bf224f2340902fbc'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'read_only'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '11a849511b8b46b5ad1e46a69d8b4b7b'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'script'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '11e32a797fe44da185c013922e477ce0'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '11e989cf490040b7b57af9beac1eefb0'
                        key: {
                            ui_policy: {
                                id: '0c90dd465e994e9db91426b01fece110'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: onChange variable (catalog item)'
                                }
                            }
                            field: 'variable'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '129dd4f40116436aa9a431b95decaed3'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'field'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '12a6459bf9e1471bb17d16271ef2e0de'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'variable_name'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1337237a81c243598576577358f5d139'
                        key: {
                            sys_security_acl: '380a822c69df4d76a2bc708de61ff253'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '13c258dedfad46bdbcda33ced991d7ad'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'set_editable'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '14872eff8e0d4816a3845d6cb7936ae2'
                        key: {
                            name: 'x_2363005_spp_rule'
                            caption: 'Advanced'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14d146b1747440189d9565ef5df1531b'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_variable'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1631e2ddbe8144da8a8482a4cd694f31'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'field'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '165e018720be40c5b607f0a1df623dea'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'style'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '17f13a58cfcd4b9ebb331440da97bc0a'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'condition_script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1890d25f8f6c4f47958d6a47b3f3eeb7'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'frequency'
                            value: 'every'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19e09625a79f490c926f81196771b952'
                        key: {
                            sys_ui_section: {
                                id: 'b85a5244f91f4a1b9d00b4f1c1700cf0'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Generated'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'generated_catalog_script'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '19f64e20c53c4945a0f00a9a33c02413'
                        key: {
                            sys_security_acl: '167629f10bb6410091a34b27399b914e'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '1ac3b759d7a5408d90b4394de70e6c25'
                        key: {
                            ui_policy: {
                                id: '2cf3a15415d247d89632003406cead7e'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: advanced scripts'
                                }
                            }
                            field: 'before_show_script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1be7471b6c68470fb737111b2656346d'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'visible'
                            value: 'true'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1c0016077dc2429b8b28fc31f3251d14'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            value: 'note'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1c0bc73bd8c7485d843bc697793d5056'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'value'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1c8b9ebc0ffd4ab2bcc2b9a45ef369c8'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'variable_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1dedceb729984f22b155cfe51d5d8280'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1dfa28184f1e47599dbdcbc350c8ec18'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'size'
                            value: 'md'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1e556e38cf6043f9ad34f33a9c59aa1b'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'variable_name'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '1ebfa1470053417a980fba5fec28edce'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: save the reply in a variable'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1f6df70437d84940bdb7f14d93bfea78'
                        key: {
                            name: 'x_2363005_spp_button'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1f905d3c67ed4efdb99829904be3a420'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'applies_to'
                            value: 'table'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1fc7ca1acff34313bf1e36c564553e16'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'size'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '201f8fb49c9f4bab912bfc4bbac00c48'
                        key: {
                            sys_ui_form: {
                                id: 'f319bc8eaa8a47d2a0e5f03c4cddf5dd'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21207583cbd840f0b12bce819decb5c6'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'visible'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '21ffcb09aba54aa5af7204a65224a99d'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reply_text'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2255a2b53c38465c99aa22f76733e72c'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'frequency'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '233a1f80edba4292a61ab0256a4a7f30'
                        key: {
                            sys_ui_section: {
                                id: 'b85a5244f91f4a1b9d00b4f1c1700cf0'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Generated'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'generated_client_script'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23fe2366dc774a56a22d706c0ee5647c'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'applies_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '241b94e4ad3742e0bfcb4fd8376ef5e5'
                        key: {
                            name: 'x_2363005_spp_rule'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2581750186594be8ba6ef7c7eed875b9'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'variable'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25a7b549911541febc10eb2f0604e3c6'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2604021f63084192a71851848438e4ec'
                        key: {
                            sys_security_acl: '53b6300a396d4d57bbc8a564d84f6eae'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '2687f494edb24926896619cca0c09f7e'
                        key: {
                            ui_policy: {
                                id: '0277b87ae3fb4665b22770d3b6b1a8be'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: onChange field (table)'
                                }
                            }
                            field: 'field'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '27e5eeb4526949a4be0a9c220894d5c1'
                        key: {
                            ui_policy: {
                                id: 'c8e00339592f47aa81c180906b3259e4'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: script condition'
                                }
                            }
                            field: 'condition_script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '291b409748094427b362f086429516f5'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'revision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29daab54973e427eb3ca5e0c9ac115aa'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rule'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '2b0c02854aab499882945c7f7bb2d8e8'
                        key: {
                            sys_ui_form: {
                                id: '86001aa40fbd48258da380d58607ddbc'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '14872eff8e0d4816a3845d6cb7936ae2'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Advanced'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2c19ba6fd4c54f6e916a1db76b745b7a'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'variable'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2c3bbcd891e74ee09af9bd6dcaf373e2'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2cb6d74edbe04172b171e92c924f1e41'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'values'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2ccba975fdd54b9f893279c6befb92b9'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            value: 'warning'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2ce46d3d4c7a4a41a6a53256172d517e'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_variable'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '2cf3a15415d247d89632003406cead7e'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: advanced scripts'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2db202fdd7d44f018c2c1cdf1239dd53'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'popup_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2e83dbf53b1141e8b05fc7a62c0543c8'
                        key: {
                            sys_security_acl: 'dc87c8b6228742f5b5189832469eff34'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2e846933b01a476f8eb8ae9167162af1'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fbedac489f04244a1fa5d0669000fe8'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'catalog_item'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '2fc5e45656ae40269311916f67ac97f5'
                        key: {
                            name: 'x_2363005_spp_rule'
                            caption: 'Popup Rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2fcb711c4c554cc2a8cb6d21ba0f9d59'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'value'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '300d58de4399475095793a5fc1629ff9'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'popup_type'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '30a19f8da1b24e70b02f9f3d51500b82'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ui_type'
                            value: '10'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '319de84411354ec8aa0d55f1ee5c7bcf'
                        key: {
                            name: 'x_2363005_spp.admin'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '31eb0ff39e544e27b55ffe7ea5cb90cc'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'run_script'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3205f92eb8854e0fa8140a3ea6a4ad03'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'mandatory'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '323413fe1a014917ada66fd84622fbb4'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'mandatory'
                            value: 'true'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '334918ac60b144d083b1ccbcfe11fd1a'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '345902b37f464448a8fa5c22bcad1800'
                        key: {
                            sys_security_acl: '9b51c00d5efe42cebd228f79d02492aa'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3466e0f3123f4f75961e67b4f631e3d2'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'clear_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '34ee32ef785e4126bada6ffe3c20eca1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'afc5b7ea213f49448e09710e5e10b312'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3648d4511fa640ada48d02e69819dc0f'
                        key: {
                            list_id: {
                                id: 'fe2b69d024e8491986d2d622b5b19d94'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'variable_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '382ecf27eda54804a7ebc757d70f3c66'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'url'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3875092641f14391a048eef482ad5449'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'size'
                            value: 'lg'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3917d33e208845f5bde5fc8a9848973f'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '39482975382d4272be0b5849011cd7fa'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3a1e661ca7604a6ea72e00e6496c3781'
                        key: {
                            name: 'x_2363005_spp_rule'
                            caption: 'When to show'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a8d3cc36f3743c48c1cef8ca0305897'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'error_message'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ab83a0c2489411c8eac26dc71f523ed'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b24339e0081486bbdd8ae220d006226'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b8f7be3d3154e2a839156a186e318d9'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reverse_if_false'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3bfefb7119c7413ebc1e0c6253ee10f3'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c885859aee440b588b2796f0d0f91d9'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'before_show_script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3cf66251baef42c59a5717b98c38f24d'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'revision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e860b38facb4592b1f7c0f93ded39da'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3ed75c67de414f52ad57dd12137a9e1c'
                        key: {
                            sys_security_acl: 'f5860e0d1a5b4317aaae825b50a7efa7'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3f2fb30fa05f43358a975806a4b23cdd'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4076257720e743b78c5f5fc8c80d6b25'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reply_field'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '414418add1734954855f902cc2c34db1'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'size'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '425545aaa24c490ba863c99eced517d5'
                        key: {
                            ui_policy: {
                                id: '2cf3a15415d247d89632003406cead7e'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: advanced scripts'
                                }
                            }
                            field: 'server_script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '432981796a064159976c0e8188c2066c'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '449e911a7fee4fc3b97df433d8b2ac0c'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'order'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '44dcba4347e640a19d4eae360e64e4ee'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '468a1cb933264b4ab959e3e41ade1fda'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '46d1d937bd024c35b45c38d243649c40'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'applies_to'
                            value: 'catalog_item'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '47a16eb247db4c5297248895c1149740'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '48c2be56836d44beb8766de80677b85c'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'open_url'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '4984f7a4e5364d318dfe91121a409316'
                        key: {
                            sys_ui_action: 'e53ad91f1cf5435492b16d469fc93772'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4990c448007d46228522dd12dfef5c11'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'global'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4a50ae410c6b4fbaaf06795a75e9df9f'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a8a34eb791141af9085a22fca6bc6c6'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4b14af31f1eb4fcd9d8097aa145dcf2f'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ea9216f578c4516805785107bd331e6'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'generated_client_script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4fba9bd3fc65436399754adf61fbafbd'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'action'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '502ee1acfa2c499090fef9f11e706746'
                        key: {
                            sys_ui_form: {
                                id: '86001aa40fbd48258da380d58607ddbc'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3a1e661ca7604a6ea72e00e6496c3781'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'When to show'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5052057161224ad8bcbd899192272a96'
                        key: {
                            sys_ui_section: {
                                id: '3a1e661ca7604a6ea72e00e6496c3781'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'When to show'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'condition_script'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '51aa60dc769a478c837a6adea0c22f0b'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '51ac98ff5d5c44f497cac45aeff1340c'
                        key: {
                            list_id: {
                                id: 'fe2b69d024e8491986d2d622b5b19d94'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '521a0b11ffbe4a5787a6d7e1a88b84ec'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'table'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '535df3d0f73b440d80a9a4f17607cfe6'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '556fe86f5c2346a0b1296d835d537c93'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'size'
                            value: 'sm'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '55acda33d52f46269ba28d0e80fe45a2'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '56342a61509042c1add43d310a8e0d5b'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'frequency'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5836f3c01d284e6cb3c0d2e219902a7d'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'message'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '587c96535b324127a2336f44ffc8eb58'
                        key: {
                            ui_policy: {
                                id: 'c29521b8e18f4f97837a6421df4c672a'
                                key: {
                                    table: 'x_2363005_spp_button'
                                    short_description: 'Popup Rule Button: value / message'
                                }
                            }
                            field: 'value'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5a3153bd2d8249739381b63441e71525'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'applies_to'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5a5f969661724a7a9909871c293f0952'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'table'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5aff7b875e4349ac9196883a4b1cd29e'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reverse_if_false'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '5c91456e0fb7416ea6cddc32840da8ac'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5d5ced5ba9e847a8a50d85ee9b7bf3dd'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5daafd9607384d8da2b28d6a080fbe7a'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'mandatory'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5dfa4d7bdb504cc99d425ccd6e527d50'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_field'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5e08deb7c8df4db49f30d2bd8342646f'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5e2a6f01c54f4b88a1373964efbd1fd1'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'revision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '5ee5d6a909254f79a0a7d7ad3d03e8dc'
                        key: {
                            ui_policy: {
                                id: 'bea2d80211b24827b77b2cc11d348b72'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: table fields'
                                }
                            }
                            field: 'table'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5f27df063df242a88feccf03a284c78e'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'type'
                            value: 'onChange'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '5fade5263ab348a9916f7c683f3b0b6b'
                        key: {
                            ui_policy: {
                                id: 'cbd4b07abe0444caaf4bb12b97a1b722'
                                key: {
                                    table: 'x_2363005_spp_button'
                                    short_description: 'Popup Rule Button: variable (catalog item)'
                                }
                            }
                            field: 'variable_name'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '5fe64761f09246e3b1f6e78638f164f8'
                        key: {
                            ui_policy: {
                                id: 'd1199eae63b44843ab6920f280a3c4e4'
                                key: {
                                    table: 'x_2363005_spp_button'
                                    short_description: 'Popup Rule Button: URL'
                                }
                            }
                            field: 'url'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6140c078c2d242888bfe2a2c5faaa726'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'generated_catalog_script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62285ebe032a4d7ab9abab3943ad8cff'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '624d71294f1c4d3bbd1ee17bf43b0c9a'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'read_only'
                            value: 'true'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62769e4dd1a74f7a9cc14eac88ffcb75'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '63be79708f3440e3baf726a926a8b871'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'view'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '64d7695d11374d2980097a402249d1ec'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '659dcd0ee9c84580935e8ca34c30e72d'
                        key: {
                            sys_security_acl: '3795915cf0e14aa8abf5e219c34fe307'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '65fc11d9b1ee4a17ac38c6acecda9d80'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'value'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '660326a239034dfd930943caf22abaca'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '664b1d2863424f799a22c1304ceea318'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'cancel_submit'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '669ee04e2ca446d8a70f11ec77198568'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'catalog_item'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '66c33c51fa574789b7b3b5f9a556a7a1'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '67fcc88a5f8149d4b70d85b3a9d980e1'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'table'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6857564ed4e84073b833a28f34f06751'
                        key: {
                            sys_security_acl: '9d2d31c0301a44db94afea1071f93d53'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '68789b467be1424597a2e79fea2e40f2'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'applies_to'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ac3755165294207a1d6592f8ac0458b'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'revision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6c08a60f6542410a956a9391df768338'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6cc2f3a6fd5442e8aec430541d8e2b37'
                        key: {
                            name: 'x_2363005_spp_rule'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6d878b00b38a4ac5a1456c6cc98dae58'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'applies_to'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6f173891cd154df8aff945cd9060c916'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'read_only'
                            value: 'false'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6f9b0218ba054123a762825fbe75d3b9'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6fbc0249ffb44ef6826a79354667e863'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '70d935c8a6d24a99988becad2a02d06e'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'applies_to'
                            value: 'table'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '711f3710527446a0b672a8f30ce89dd6'
                        key: {
                            sys_ui_section: {
                                id: '14872eff8e0d4816a3845d6cb7936ae2'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Advanced'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'advanced'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7158e46d17c543c5a0a368c54c3b6344'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'catalog_item'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '728efa98ea16478992aea58f41b76e2a'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'generated_client_script'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '728f0356ea79421982467274c24e6ccb'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: typed reply'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72fe9c5ccb88482eb09d31192937c3b7'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'rule'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7326d6e1d824453e8d92a2117caa282a'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'new_tab'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '73993cf03654449080a87234f5c8fea9'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'none'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '740a18a14187442da2bbff4ec7ecf35f'
                        key: {
                            ui_policy: {
                                id: 'ba4ccafb58424937a3ae28766a8458fb'
                                key: {
                                    table: 'x_2363005_spp_button'
                                    short_description: 'Popup Rule Button: field (table)'
                                }
                            }
                            field: 'field'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '74893876db9f4c1998e4a03baf74277b'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reply_variable'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '749fc82191994b9492b7380dcb8e0a0f'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'field'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '74cda740d9e94da3a36a8d48a99bdfe2'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reply_label'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '750f5e0961cb43848de0a33a8ce93a79'
                        key: {
                            name: 'x_2363005_spp_rule'
                            caption: 'Pop-up'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '76bf50c7271a4824b401d9e6bd9c3dee'
                        key: {
                            sys_security_acl: 'bd04fe9103a246a882a965f4426ed896'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '76e399893f884a33b72058a8333ccaf9'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'clear_value'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '779e3a859e114aeab4670a72306129d6'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'visible'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '781c49d7d22548daa81827def664f162'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ask_reply'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7943e0b0380f454c92a280872596ed66'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'applies_to'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '79a2e5b23b514e48b44f6c3435f2b5a4'
                        key: {
                            ui_policy: {
                                id: 'b298a31d11e84186820c9d1f72ca52d5'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: view'
                                }
                            }
                            field: 'view'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ab29fdcded04e84bd555320aa998d93'
                        key: {
                            sys_ui_section: {
                                id: '14872eff8e0d4816a3845d6cb7936ae2'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Advanced'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'before_show_script'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7ac6a0d447804a0084e385a6f22bc542'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'field'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b6997a8b0b145af8f11f07c173c870d'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'value'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c2ca6e21a2945f3bfcdbbca57763f10'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c3aee48b6d94ca5812223cfc61712c4'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'variable_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7c5d115ea84f4ba4bbe5db6312ac83ac'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'title'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7cbeef2a5f1548aabb1ad3171f9c22ed'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'values'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d163f284a92417a8f42f348c02d1151'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'applies_to'
                            value: 'table'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f53c697a3d349f78b12955ca7b028dc'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7fa3145b59a9400ebc90f603f8211fac'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            value: 'question'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '809efaca820548db9e8977d6d555f3c3'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'variable_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8581de800f334b6b9a05815adc82c5a1'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'read_only'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '85ee42e08722463d93b13b0b69984351'
                        key: {
                            ui_policy: {
                                id: 'bea2d80211b24827b77b2cc11d348b72'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: table fields'
                                }
                            }
                            field: 'catalog_item'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '86001aa40fbd48258da380d58607ddbc'
                        key: {
                            name: 'x_2363005_spp_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '877c39b0a23f45e4b04898087ce3a5ab'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'size'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '87d6c702958748efb3c12740efb3b9dd'
                        key: {
                            list_id: {
                                id: 'fe2b69d024e8491986d2d622b5b19d94'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'action'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8830f763917847868b88b3af1470dd39'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'set_not_mandatory'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '8a514bf6b0cf4454b0e1a071e6b801b7'
                        key: {
                            table: 'x_2363005_spp_button'
                            short_description: 'Popup Rule Button: script'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '8af3c962ec714bc9b8d465089cf42204'
                        key: {
                            sys_ui_form: {
                                id: '86001aa40fbd48258da380d58607ddbc'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c56d37cea244b6a98a0ef7de14f170f'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'label'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c8e53b82c0e47c5b891c3c32dc12637'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'variable_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d3cc589d53141298fcf6d177b81d644'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'label'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d9cf07971104bdb9fd0e0aabccf554b'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8dfcf13ff1d847edb882d41de5e034da'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8e732a7bab8b4e6b9fbb58ce779c4e63'
                        key: {
                            ui_policy: {
                                id: '8a514bf6b0cf4454b0e1a071e6b801b7'
                                key: {
                                    table: 'x_2363005_spp_button'
                                    short_description: 'Popup Rule Button: script'
                                }
                            }
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8ed38deb69144a59af197b9b3e1002f6'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'table'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8ef6730b319244d39e71e0e4938e52ca'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'frequency'
                            value: 'once_session'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '903fd449872549f19fc084e11c34b86b'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'url'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9059bea9803e4353babae3b9c4820384'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91ec1834b0dd4653a23f8d920e6a86e2'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'frequency'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9263813fcc584ad6aeb23ac507cea319'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '92becf0a25394176a8455033a334672d'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'rule'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '94d41c9f7fb247f0896813c1b434acef'
                        key: {
                            ui_policy: {
                                id: 'ffc4cb97548240f399bbaf046f58ecfe'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: values (onChange)'
                                }
                            }
                            field: 'values'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9517b9fd4abf4ce8b9e22a019a8b33a2'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'type'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95948118caa3440f8dbd326b3054fda6'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '96581978a27f4980b85562c1fa93510a'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'field'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '96aa099e549649018cd25ec68e96055a'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'field'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96b5b0f010fd43bb90e1e5bf1434f25c'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '96d8116e5bc14770aed883bf181c8fc8'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'type'
                            value: 'onSubmit'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '97430f57a8df4b29862ae71884b19f5f'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ui_type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9747be4cca5c4a238d499444614248f1'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9848997c1d0c4425940b94d29be02fe7'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'table'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '98720e8b72bf47dab262430078910334'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'table'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '987bbbcc9d714589952078b1e299f256'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'field'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9a3ba4dcc5e941b79e878227d026f685'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'set_readonly'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9a3fc4bb28554157bc73421f46dcbec3'
                        key: {
                            list_id: {
                                id: 'fe2b69d024e8491986d2d622b5b19d94'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'value'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9ac2d9182fe0457aa09e2ab8de77d659'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'applies_to'
                            value: 'catalog_item'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '9b1657e9479d4f2bb506ebdbd0241ab1'
                        key: {
                            ui_policy: {
                                id: '728f0356ea79421982467274c24e6ccb'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: typed reply'
                                }
                            }
                            field: 'reply_required'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9bdad8c4349349a09c69decce6203663'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'mandatory'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9d7de365d59e4068a44b01402a2ca655'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_text'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '9dfb414896fe4284b31aeb4b8989d333'
                        key: {
                            endpoint: 'x_2363005_spp_transfer.do'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9e1ccdcaa3604869990960a32d14400d'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9e96912876ad42c5bf9286b8bd02002c'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'afc5b7ea213f49448e09710e5e10b312'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a148297490a64715b364895b416d5791'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a159d7794ba64ca18840f4637a15dcc8'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1f33c31cab74066979b3a548a5bc0da'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ui_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a25d78475a034427ab7c4660aeeb43e3'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                            value: 'info'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a3885bba0d6e4353bfef9fb8effeb707'
                        key: {
                            ui_policy: {
                                id: 'bea2d80211b24827b77b2cc11d348b72'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: table fields'
                                }
                            }
                            field: 'condition'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a3fe3e6f80cf4280b858e0f6e7355c14'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a438d7cad86249588a6c34876aa08abe'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'allow_dismiss'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a44f8b340f1044c69a4a200691784d35'
                        key: {
                            list_id: {
                                id: 'fe2b69d024e8491986d2d622b5b19d94'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'field'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'a4a08ea4154e401a9035226f16c40601'
                        key: {
                            name: 'x_2363005_spp_button'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a65fefba29694ed3b611bd3074f45d7b'
                        key: {
                            sys_security_acl: '6ae6b07afe3e4ae1aef52a6117367541'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a7225e44bb744565a84e6d6d36911ff8'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            value: 'info'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a7499276135640c497a53a505cdbb45c'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'field_message'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a7526547ffdb4e95acb496f54f86bf83'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'mandatory'
                            value: 'ignore'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a788c89a54fc4b339f8a4d35e59897e6'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a7b2d72501ef4ffc9ee4efdd8b76328d'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'revision'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a7dc9b7c644e4eab837dd292c8e24b69'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'read_only'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a8a1993fb62d404c990be00f21295686'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                            value: 'danger'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9090c470d8f47b2a528a93feb2e2c26'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a90dcade7e54439aae081ff4b8ca5da7'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'visible'
                            value: 'false'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a90e65226b9c4ed0af57f5a5520e1a2c'
                        key: {
                            ui_policy: {
                                id: 'bf76fb3572524fd58440c5c6d3e4810e'
                                key: {
                                    table: 'x_2363005_spp_field_action'
                                    short_description: 'Popup Rule Field Action: field or variable'
                                }
                            }
                            field: 'variable_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa02783fc5654476944851aaed95060d'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'size'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aaeae8f0a4a44d7483e311a273cb9ea5'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '5f90cce3879340c5a17194c2d2af7b36'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab2af7caee6646e8abd56e79a9b01f88'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'abfa24b3c56244c7adb6997c6d9550b4'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'acdfa6c100f546f48a880c5fea0ce062'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'acf87739457741d9aae7d06792f01cfa'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'applies_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'adec560a447a4f8292cf7f0ef490d9b9'
                        key: {
                            sys_security_acl: 'bcdc1b0bc20046f9b55210aa88a3a6a2'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'af490b40a9ef43bdacb005f9463c6199'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'applies_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'afda16fb1a994e7fb21724629c7a1ad9'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b0622d876fa74f93ab359dc8572972cd'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'show_field'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b0b1cc3b13ae44adb4956775584d42b7'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'new_tab'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b16f47263048488d9537d3499a5eb44b'
                        key: {
                            sys_ui_form: {
                                id: '44dcba4347e640a19d4eae360e64e4ee'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            caption: 'Popup Rule Field Action'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'b298a31d11e84186820c9d1f72ca52d5'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: view'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3d3cee96894423b82148e024f8ae0c9'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'allow_dismiss'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b43043d53ba84d5b9bc6efe87c70f634'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                        key: {
                            name: 'x_2363005_spp_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b525fe7595264060aa1a843754883c00'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'clear_value'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b55a44ca2d8c416fb9bfc9b146ae7bd5'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'condition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b7ba83caa90c414d9691716eaf3b14cf'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'read_only'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b85a5244f91f4a1b9d00b4f1c1700cf0'
                        key: {
                            name: 'x_2363005_spp_rule'
                            caption: 'Generated'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b8626cadeec54d9f98c01f325b1ceab2'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b8fe887a5c774524b551a2e36c273adc'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b93337316eb149e28c23998f7efa0948'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'applies_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b93b661000be4e9a9fb2938252d16a20'
                        key: {
                            sys_ui_section: {
                                id: '14872eff8e0d4816a3845d6cb7936ae2'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Advanced'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'server_script'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ba10d9b2e4684e149a617073bd663111'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'frequency'
                            value: 'once_form'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'ba4ccafb58424937a3ae28766a8458fb'
                        key: {
                            table: 'x_2363005_spp_button'
                            short_description: 'Popup Rule Button: field (table)'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bc0417ed23ae4056918e0e7eb3802173'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'mandatory'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bc8c3d3584df44b989a92d69221ccdf1'
                        key: {
                            sys_ui_section: {
                                id: '3a1e661ca7604a6ea72e00e6496c3781'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'When to show'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'use_script_condition'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd29cb10e2304363bf9ec2e1c1061c0e'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'visible'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'bea2d80211b24827b77b2cc11d348b72'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: table fields'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'bf76fb3572524fd58440c5c6d3e4810e'
                        key: {
                            table: 'x_2363005_spp_field_action'
                            short_description: 'Popup Rule Field Action: field or variable'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bffe910d041c40499033bde74d19ecdb'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'c0317d041f7d4f9baaab0d054718cdd9'
                        key: {
                            sys_ui_form: {
                                id: '86001aa40fbd48258da380d58607ddbc'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'b85a5244f91f4a1b9d00b4f1c1700cf0'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Generated'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c03dc764230d48d3a9ba3b804da1ded2'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'server_script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c08828f744464b12a5b365bf9848d4b6'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ui_type'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c1eb8601dfd94e52a9a93396bf76c4fd'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c1f1e83d5eb94a6f8e20b9334a767954'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'set_mandatory'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'c29521b8e18f4f97837a6421df4c672a'
                        key: {
                            table: 'x_2363005_spp_button'
                            short_description: 'Popup Rule Button: value / message'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c3399c51a4404fd29062dc58ddf46509'
                        key: {
                            ui_policy: {
                                id: '728f0356ea79421982467274c24e6ccb'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: typed reply'
                                }
                            }
                            field: 'reply_text'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c41a6468181f441ead95961e951c9cb8'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'value'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c4665556bb944888850adb9f4d600083'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'applies_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c53ac8daeb6e4c83b3f314eb39c26eb8'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'c620543db5a745d690c148772b63d3a1'
                        key: {
                            sys_ui_form: {
                                id: '86001aa40fbd48258da380d58607ddbc'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c699588b1f3c4c1d8deef8ec6c063033'
                        key: {
                            ui_policy: {
                                id: '1ebfa1470053417a980fba5fec28edce'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: save the reply in a variable'
                                }
                            }
                            field: 'reply_variable'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c77b3ff922104db7bf4b1c7fb25d8378'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_label'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'c8e00339592f47aa81c180906b3259e4'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: script condition'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c8eb957c0749493d84ae91496c7265a9'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rule'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'cb3bf6daff9649169de2fbed95e82411'
                        key: {
                            sys_ui_action: '71fbfb3c98fe462ca974a6685815018c'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb6071ee740c44c7be2e0b3e8fb60c61'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'clear_value'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'cbd4b07abe0444caaf4bb12b97a1b722'
                        key: {
                            table: 'x_2363005_spp_button'
                            short_description: 'Popup Rule Button: variable (catalog item)'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cc6bce09882f4137803a082f70709daf'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ui_type'
                            value: '0'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ccd4e7136c9f46c2a5d497fe33129bab'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'visible'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cd83159000c74083980b6e45bd7235f9'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'applies_to'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd0f98d53769f4002b9d352baa5a90dd5'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            value: 'success'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'd1199eae63b44843ab6920f280a3c4e4'
                        key: {
                            table: 'x_2363005_spp_button'
                            short_description: 'Popup Rule Button: URL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd16dfc0f2c824e689528575c7b3cbbcd'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ask_reply'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd20afb1fc4a34eafbed27563357f81c7'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'info_message'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd20c15953e6e426a84332b82c55a1786'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd2a4ad8b7ffc452797f6a1689e1caded'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd3e044e41c3a4d6581f2e2c415225d70'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'view'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd408412124414e7ebe7e9798ea2778e3'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd43ced52fe2c44ba9dc206d15ef6d751'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visible'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd55ba31957034a2980a81bbf7bd3f2ed'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'condition'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd767c03c03a843efbc0545d3c112e2ab'
                        key: {
                            sys_ui_section: {
                                id: '3a1e661ca7604a6ea72e00e6496c3781'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'When to show'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reverse_if_false'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7b4c382e14147a1b1e5219b1aebd4f3'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'use_script_condition'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'd9050c6d8263442fabca1c5075e8a2a4'
                        key: {
                            ui_policy: {
                                id: 'd1199eae63b44843ab6920f280a3c4e4'
                                key: {
                                    table: 'x_2363005_spp_button'
                                    short_description: 'Popup Rule Button: URL'
                                }
                            }
                            field: 'new_tab'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd921f8b068654983b43c31319d3a47ed'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'advanced'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd92870e507244fc6b41060076f7249a2'
                        key: {
                            sys_security_acl: '88721bb9f68b4ca681419fa901e39355'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9c4aaa5e90c425f89d06388c1a57d7e'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'view'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'db4cd5ac8d72481ebc8be483df3f0ae5'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'read_only'
                            value: 'ignore'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dcc47b47dcf54c6391117e801066b148'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                            value: 'default'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dd0d734cdc064d58a15052a5f0ec210e'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'allow_dismiss'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dd7ed110342a46cc8d238dfa4badcbee'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'advanced'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'df2589da80ab480cba8031582d84d0f4'
                        key: {
                            sys_ui_section: {
                                id: '3a1e661ca7604a6ea72e00e6496c3781'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'When to show'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'condition'
                            position: '1'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e112115dc8ff4486a506c4a8b5643238'
                        key: {
                            name: 'x_2363005_spp_field_action'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e328a837dcd54563a8ef2ce90817e94a'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                        key: {
                            name: 'x_2363005_spp_button'
                            caption: 'Popup Rule Button'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e44ebbf5c1af421ba7a993085cc7cbba'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ask_reply'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e49677f2294a4f4582fc4b15c9b52b09'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'new_tab'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e6feaea35c7f4506b462f073f0da3723'
                        key: {
                            sys_security_acl: '0ce2db8f0d3a43618b6096ccd9588548'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e7269271ccb240e8a28358dc8f0d7f31'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'mandatory'
                            value: 'false'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e73bc365341242e2b4fbb78b2eacc312'
                        key: {
                            ui_policy: {
                                id: 'bea2d80211b24827b77b2cc11d348b72'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: table fields'
                                }
                            }
                            field: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e772da764e0e4605b88e5be92c8dcccc'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'revision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e79ae4ba20844f5ab575344c4a564044'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'order'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e7fd70c0bcf245f7ac432ff43fc69a71'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'style'
                            value: 'success'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e80d66689ebd4ba3a38cf3eb6f079b79'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'variable'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e845ec641e3d45778b7aeeb748332c5e'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'table'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e944621d4e854fa48c3008d0c50ca433'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_label'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e9d0911ab213400db118192c175eb46a'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'before_show_script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9f478cd5ae54304940cc09b1f254ec9'
                        key: {
                            list_id: {
                                id: 'b4ebf05d0880420185ae5f0cdb4c0451'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eaeb4414261c4f0d9aec6ee56a7424f9'
                        key: {
                            list_id: {
                                id: 'fe2b69d024e8491986d2d622b5b19d94'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eb45a365eb4542308c8dff42985b34ce'
                        key: {
                            sys_ui_section: {
                                id: 'b251ee3c91bb4869994ca56ca05fa3ab'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    caption: 'Popup Rule Field Action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec2b470b90af41c4b19b4ea7bd4b8523'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ecee6549cc494007a88f76c429edcafe'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ee154dc22c0a468799119cc6c9531c36'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'frequency'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'eff9ce7971ed42a194c160b31157cc6c'
                        key: {
                            name: 'x_2363005_spp_field_action'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0b7893749e3407cb5e540d289c8073f'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'submit'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f13ed3c054fa41849abd9a1e181b4d51'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'global'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f1cb9d25291f423bafe062dd13b48672'
                        key: {
                            sys_ui_section: {
                                id: '2fc5e45656ae40269311916f67ac97f5'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Popup Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'order'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f1d76f71a7d6499abdd22e01e3199b54'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'applies_to'
                            value: 'catalog_item'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f226ba9064874c09a6c3eb6fc9103ef3'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_text'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f29958296af04ef9863e4f242ea37ffa'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'use_script_condition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'f319bc8eaa8a47d2a0e5f03c4cddf5dd'
                        key: {
                            name: 'x_2363005_spp_button'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f420886526ff4344ae48e843378b2edb'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'popup_type'
                            value: 'reminder'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f48e15136691447c89081cf43e1ce50f'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'catalog_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f56417b024164a109fcc8a61901101b0'
                        key: {
                            name: 'x_2363005_spp_field_action'
                            element: 'mandatory'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f62c00a9291b45298a41654ccc099087'
                        key: {
                            sys_security_acl: 'f3c1e732435f4bddbc7947e28ecbcb83'
                            sys_user_role: {
                                id: '319de84411354ec8aa0d55f1ee5c7bcf'
                                key: {
                                    name: 'x_2363005_spp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f82d13878cfa402f933261cf6cc3682d'
                        key: {
                            list_id: {
                                id: '5c91456e0fb7416ea6cddc32840da8ac'
                                key: {
                                    name: 'x_2363005_spp_field_action'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'f93788f212d64cd09fd123d0433806e2'
                        key: {
                            ui_policy: {
                                id: '05a097205e25475f89281f4ccd2b2395'
                                key: {
                                    table: 'x_2363005_spp_rule'
                                    short_description: 'Popup Rule: save the reply in a field'
                                }
                            }
                            field: 'reply_field'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa702df0b035413aa9a435e86f356143'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'reply_required'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fa758f708c33457aad5e2fd4e2bbd1c8'
                        key: {
                            name: 'x_2363005_spp_button'
                            element: 'action'
                            value: 'hide_field'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fbc5515eb3684ed086dc491e59e5b281'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'server_script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fd82317d0bc549f4b8fa0c96b8ba0a80'
                        key: {
                            name: 'x_2363005_spp_rule'
                            element: 'ui_type'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fe181dbf43f741a89ab5d092d9720037'
                        key: {
                            sys_ui_section: {
                                id: 'e38bccd7e5744c12bb0763aeb31c3a90'
                                key: {
                                    name: 'x_2363005_spp_button'
                                    caption: 'Popup Rule Button'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'fe2b69d024e8491986d2d622b5b19d94'
                        key: {
                            name: 'x_2363005_spp_button'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff40e5724fb24fab9f3af98b3aa78207'
                        key: {
                            sys_ui_section: {
                                id: '750f5e0961cb43848de0a33a8ce93a79'
                                key: {
                                    name: 'x_2363005_spp_rule'
                                    caption: 'Pop-up'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reply_required'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'ffc4cb97548240f399bbaf046f58ecfe'
                        key: {
                            table: 'x_2363005_spp_rule'
                            short_description: 'Popup Rule: values (onChange)'
                        }
                    },
                ]
            }
        }
    }
}
