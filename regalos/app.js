
// =========================================
// WHITE ELEPHANT GIFT EXCHANGE
// VERSION 3
// =========================================


const form = document.getElementById("giftForm");

const message = document.getElementById("message");

const result = document.getElementById("result");

const recipientName = document.getElementById("recipientName");

const submitButton = document.getElementById("submitButton");

const encoder = new TextEncoder();


// =========================================
// EMBEDDED ASSIGNMENTS
// =========================================
//
// Replace this object with the complete contents
// of your generated assignments.json file.
//
// =========================================

const assignmentData = {
    {
  "version": 3,
  "iterations": 200000,
  "participants": [
    {
      "id": "8196ab249857e832a0340535",
      "salt": "R8TxsIBgyJWcX6RqX3QhTQ==",
      "name": {
        "iv": "aV3L1qtnOPkkRiWU",
        "ciphertext": "my43fQcapVnKcp0FlJjAOqdFXostNk8="
      },
      "assignment": {
        "iv": "+8nTDq2x+il7qTBk",
        "ciphertext": "Zhc1aqdcF0So+TCpGtSdhkEaTZjW1fY="
      }
    },
    {
      "id": "e3872b22eb4c0ed4eb374e52",
      "salt": "G1bcm0wC8U/cwH7329GWYQ==",
      "name": {
        "iv": "2ZPdyVvyavvDwu4k",
        "ciphertext": "Gtk7zXF+F+bx7RMilk3b6vqojCy1g20="
      },
      "assignment": {
        "iv": "8eyUvQ+NmnPazVRj",
        "ciphertext": "M+YohAheQ/9188O+tD+8ocro7LMn7r8="
      }
    },
    {
      "id": "a627c5aedfc3759bbfb71789",
      "salt": "9cxEpx4oyDXdC3G6h4lLRQ==",
      "name": {
        "iv": "e92UMyoWMg85LMhy",
        "ciphertext": "TsVLLPtP1VBZbF/eNeOfZqeM6Bc/EyE="
      },
      "assignment": {
        "iv": "ctvABI2Ur0s2n8BT",
        "ciphertext": "0sJru8MmqWvOylp8HEFh966b7g=="
      }
    },
    {
      "id": "0f9333c251b94c94c529f885",
      "salt": "r+zylFXpfSo9DIU7jIop6Q==",
      "name": {
        "iv": "mFKyDwWZBAg3qB86",
        "ciphertext": "Z2Hpssp71i96z54jOt+a6DTgkw=="
      },
      "assignment": {
        "iv": "nMfSBm+oWkEKTyBu",
        "ciphertext": "4QWov6Rk2U126b/xusIBhN0Kk8jT3BA="
      }
    },
    {
      "id": "ffe664e9c4a4b82d0a70edcc",
      "salt": "wUIQRxz2cJvEccyIZCGEJw==",
      "name": {
        "iv": "8NMXea9rwXj0yqW6",
        "ciphertext": "UZuvcs+2vmgixnhQGX4g/8MUZnyOElY="
      },
      "assignment": {
        "iv": "Gr9Try1f7BO4GZZg",
        "ciphertext": "26uGlbkRWfH33KHha0vf05MRp2LOlQ=="
      }
    },
    {
      "id": "e91434d3afc3f35303d291a2",
      "salt": "NYlcA0ZPyHqNzuaDta3Ksg==",
      "name": {
        "iv": "9MUAt+9HZsp0RpNJ",
        "ciphertext": "y9MFiZ8ZgDcdUjQAw+jaFcAaLAh56Q=="
      },
      "assignment": {
        "iv": "pviKRjb+uPI77BYe",
        "ciphertext": "p0W2NOObEq5Kk4FzYZ+LjZcDLWc="
      }
    },
    {
      "id": "3ff151903777eae6cb8ac591",
      "salt": "g4JnKcvpw5FyyM1a4wjjTw==",
      "name": {
        "iv": "ZbO1tcTaQTvdPo/b",
        "ciphertext": "AHcTBF7wBPuj2rmjErNHCgiMpcM="
      },
      "assignment": {
        "iv": "nkk8iDW4o0h5eMbo",
        "ciphertext": "WbmNRkP2wSoOkpQIawxjzA0M+Dt7Z7xqxg=="
      }
    },
    {
      "id": "af852f85093ac6ece9cf645e",
      "salt": "/MQb3a/5bjvFaPZMHNtIRA==",
      "name": {
        "iv": "JLubhYyLrGmdBTkP",
        "ciphertext": "oDiOkPUCIN3VdV+kqDC8p2eGruJbFLN6EA=="
      },
      "assignment": {
        "iv": "RDW7PNjUxSgvmcHS",
        "ciphertext": "d/LreC6DD5793d05VRPyNkGwlRK+bxvuNA=="
      }
    },
    {
      "id": "c5847107fa05070b6c0806d8",
      "salt": "eSY2NFLBSHoLk9usJxX2Jw==",
      "name": {
        "iv": "Dx01u4DPPXDI52rU",
        "ciphertext": "LtKig1WeGl4BJ2DCmZYbHlCMz0ijinIHLQ=="
      },
      "assignment": {
        "iv": "ka2WFpUPuOYD3dAR",
        "ciphertext": "fzn+TnoBnAWP9VKa4rGF3gguN7ZD"
      }
    },
    {
      "id": "1f2c9d5781a785f6bce6011f",
      "salt": "cX+TxqZQ3RVKw1NpDJ1AMg==",
      "name": {
        "iv": "KDVZAiiUWZT4muHp",
        "ciphertext": "/Rpfa7PC0TaWcvT+Y7W1Fj6XjaCg"
      },
      "assignment": {
        "iv": "qE8b9cIikauDkOUy",
        "ciphertext": "15Di3iQTNWgWjC74903b/WSCaw=="
      }
    },
    {
      "id": "48ffa38cb9dfe987702fd72a",
      "salt": "p6InuEdI5HjOXOqmY+yZeA==",
      "name": {
        "iv": "OLAAtg81v0kYVDYJ",
        "ciphertext": "8NnDFkgPLLktdrV6msQ75fukFw=="
      },
      "assignment": {
        "iv": "ax2JJc813S9A1AD7",
        "ciphertext": "az7S+F3BDVZ3R44lYacPenW3/zIHAYw="
      }
    },
    {
      "id": "c0fb7cac557b76a13b61ddc2",
      "salt": "lwwMPizpjFLz8ATflGi2Ng==",
      "name": {
        "iv": "MBd/flulqC1rqutR",
        "ciphertext": "AkYWf1POzD3p/iQbL3FWzYd1rFEPwLg="
      },
      "assignment": {
        "iv": "bXV9uXLV00JkHMg8",
        "ciphertext": "i3DYx0vBruLDJygwpEomsH2rRkaFDQ=="
      }
    },
    {
      "id": "d8964a1228b37a03180d34bb",
      "salt": "tVG36tNRM6I2G+Ps5UFRKQ==",
      "name": {
        "iv": "QfUk53/m2yAjf0pM",
        "ciphertext": "ZHm8U3M52ikyZQL4ZTsNf48eFGAhJw=="
      },
      "assignment": {
        "iv": "Gx9U8DVwd6ZLE/M3",
        "ciphertext": "svtIt0OFzfJZmdAkcgoFV2xKN2Y="
      }
    },
    {
      "id": "e63e0e6a4f3ff4e134643906",
      "salt": "eLAxrrH5lXABOVU4kkwEMg==",
      "name": {
        "iv": "JZmty3bdSq7ortxn",
        "ciphertext": "CdhynZnZ7mr0WHY6ZRcZPnHbwi8="
      },
      "assignment": {
        "iv": "LiwCdQQUDFw4yRyW",
        "ciphertext": "NdkNKLLU11woTwiAdGyVZIWogos="
      }
    },
    {
      "id": "c63236c31922ba1b787e9157",
      "salt": "gSR0EXJF6bFNbcT+/nwG5A==",
      "name": {
        "iv": "NRoE9y4pXUynNi8q",
        "ciphertext": "SRPQuCAjhsjuc7rr86tstiNxyoA="
      },
      "assignment": {
        "iv": "io/zpKz6/wYpd9vr",
        "ciphertext": "0ADu9iyAlxV7cAq/XRIJ8uBSxbGoywUc"
      }
    },
    {
      "id": "2dbd0d60203ca935a614c23e",
      "salt": "8J0W22gi5hkwjJ5ld1TfAA==",
      "name": {
        "iv": "FgUnw5NsvePgCXuy",
        "ciphertext": "0pzeJnlRSSdMn84FEUs+51FbXMxfX2WP"
      },
      "assignment": {
        "iv": "lm1i74fpncjxTCdA",
        "ciphertext": "TT9hZgFfVoJG5XYEeJR/1sh3SDN1"
      }
    },
    {
      "id": "2e28aa1a7e29488e9a38d6ce",
      "salt": "uJEz3xxTjd+Q4M/rFrbVnw==",
      "name": {
        "iv": "VX2akiwDRZdIj7GF",
        "ciphertext": "ySW3pLQAq3KC0x+G5PJpYZwRp0kW"
      },
      "assignment": {
        "iv": "cuHgWLQp64pqyfHL",
        "ciphertext": "MmIdpz3hynYFM6IYgRmhwotl7MDbww=="
      }
    },
    {
      "id": "0558528956e4533118be3d17",
      "salt": "h/z8oOztPD73iTA6/YX+fg==",
      "name": {
        "iv": "gBfgSAw8RCnu3N0D",
        "ciphertext": "w7Ww5yvPrgwQuAdYbXamxki/X5+h2g=="
      },
      "assignment": {
        "iv": "WapvPCgSfz2iLGAG",
        "ciphertext": "hmEnRmlKSL9OArhrYGDl6S6uqh258g=="
      }
    },
    {
      "id": "1ba237bfb1218a95a4d3cd66",
      "salt": "H71HGlR1NKGlWiCeZ/xtng==",
      "name": {
        "iv": "hfs/RUguE/0i+m0D",
        "ciphertext": "OKN0xVVPtZZmth+6W33v5SWEIZ4ynw=="
      },
      "assignment": {
        "iv": "YlK7mM0tyNDtZgTo",
        "ciphertext": "f2/86VJ32RupYric+XsQO9U9x76fNA=="
      }
    },
    {
      "id": "ebe8b101cfd871030afdb1cb",
      "salt": "hd65RYi3LChDcEwN0DO1GA==",
      "name": {
        "iv": "q45PJwE2jNNR9RSb",
        "ciphertext": "MFHxOYpddr6dvxVkZ9jr6ix3jTtCkw=="
      },
      "assignment": {
        "iv": "peh54UXtrDirKrQl",
        "ciphertext": "aWShBZDq4a6OK+39hDEfNO0CRJLl"
      }
    },
    {
      "id": "e94a76d28eeb45322a000dd2",
      "salt": "4lwK41qFATKBUyDZBflaSQ==",
      "name": {
        "iv": "PXIaBj7cD+XS1UOc",
        "ciphertext": "U1kONAwgtq03ca9h7w0MUXi+0opO"
      },
      "assignment": {
        "iv": "U+EV9AMzMc6QJmRt",
        "ciphertext": "yqasGQKwKGLM75jFroLf58EeDSKNlg=="
      }
    },
    {
      "id": "1600323d9292dd65b570c525",
      "salt": "pgXYh9gPpmcTeF3iY+F2dQ==",
      "name": {
        "iv": "4BxUs1KvF1ZwPsBc",
        "ciphertext": "FWknhywhlFAgfL5e7sQaKcGNSDsZuA=="
      },
      "assignment": {
        "iv": "/Mi76aMQJx95iXC/",
        "ciphertext": "OtRue7heFiGw5ncAycFt/N8J/OdRHw=="
      }
    },
    {
      "id": "173240d58ca1971b578ddff8",
      "salt": "qN9lmNJQGTAbSdLD+Yi0Xw==",
      "name": {
        "iv": "xPqS8gJAz5dVO8RN",
        "ciphertext": "QxzcAleFzJFGk03GdzyWQrLnh8IkKA=="
      },
      "assignment": {
        "iv": "Q5YM99xslTJR+k2l",
        "ciphertext": "9RiUEZ+EoGjcSUSR9O0R3m+U3h5bPg=="
      }
    },
    {
      "id": "3122112248e666a9c418ede6",
      "salt": "yqHxGq36SZjm/sI5MXZTQg==",
      "name": {
        "iv": "VLBUi2Cl+6zatgMi",
        "ciphertext": "8yMoDYdV9MW68Fl9cFpyu0n5HDpotQ=="
      },
      "assignment": {
        "iv": "58Ly5ouTpuqAh0OD",
        "ciphertext": "HIWkqc3usxEQIMA4j0jA+jJriKgZ"
      }
    },
    {
      "id": "3533bd5e35f64ad109a14352",
      "salt": "l0MGKxMz4brAI6jivQ/7xg==",
      "name": {
        "iv": "xszEdT3R9sTDxy7E",
        "ciphertext": "9ZlwiDpjQNWvLA+6Trrdy1bzGft7"
      },
      "assignment": {
        "iv": "L/NclsRoKHPTFt+H",
        "ciphertext": "OowvrnRoMcN9Fgf9i9YVJVeMCwtNNuw="
      }
    }
  ]
};


// =========================================
// NORMALIZATION
// Must match Python normalize_name()
// =========================================

function normalizeName(value) {

    if (typeof value !== "string") {

        throw new TypeError(
            "Expected a string for name normalization."
        );

    }

    return value
        .normalize("NFKC")
        .trim()
        .replace(/\s+/gu, " ")
        .toLowerCase();

}


// =========================================
// BASE64 DECODING
// =========================================

function fromBase64(value) {

    if (typeof value !== "string") {

        throw new TypeError(
            "Invalid Base64 value."
        );

    }

    const binary = atob(value);

    return Uint8Array.from(
        binary,
        character => character.charCodeAt(0)
    );

}


// =========================================
// DERIVE AES-256 KEY
// Must match Python derive_key()
// =========================================

async function deriveKey(
    password,
    salt,
    iterations
) {

    const passwordBytes = encoder.encode(password);

    const importedPassword = await crypto.subtle.importKey(
        "raw",
        passwordBytes,
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    return crypto.subtle.deriveKey(

        {
            name: "PBKDF2",
            salt: salt,
            iterations: iterations,
            hash: "SHA-256"
        },

        importedPassword,

        {
            name: "AES-GCM",
            length: 256
        },

        false,

        ["decrypt"]

    );

}


// =========================================
// DECRYPT TEXT
// Must match Python encrypt_text()
// =========================================

async function decryptText(
    encrypted,
    key,
    participantId,
    field
) {

    if (
        !encrypted ||
        typeof encrypted.iv !== "string" ||
        typeof encrypted.ciphertext !== "string"
    ) {

        throw new Error(
            "Invalid encrypted record."
        );

    }

    const iv = fromBase64(encrypted.iv);

    const ciphertext = fromBase64(
        encrypted.ciphertext
    );

    const aad = encoder.encode(
        `holiday-v3:${participantId}:${field}`
    );

    const decrypted = await crypto.subtle.decrypt(

        {
            name: "AES-GCM",
            iv: iv,
            additionalData: aad,
            tagLength: 128
        },

        key,

        ciphertext

    );

    return new TextDecoder("utf-8", {
        fatal: true
    }).decode(decrypted);

}


// =========================================
// VALIDATE EMBEDDED DATA
// =========================================

function validateAssignments() {

    if (
        assignmentData.version !== 3 ||
        !Array.isArray(assignmentData.participants) ||
        !Number.isInteger(assignmentData.iterations) ||
        assignmentData.iterations < 1
    ) {

        throw new Error(
            "Invalid assignment data. Check your embedded JSON."
        );

    }

    if (assignmentData.participants.length < 2) {

        throw new Error(
            "No valid assignments found. Paste your generated JSON into app.js."
        );

    }

    console.log(
        "Assignments loaded:",
        assignmentData.participants.length,
        "participants."
    );

}


// =========================================
// FIND PARTICIPANT AND DECRYPT
// =========================================

async function findAssignment(
    enteredName,
    password
) {

    const normalizedEnteredName = normalizeName(
        enteredName
    );

    // Try each encrypted participant record.
    // No plaintext names or lookup identifiers are required.

    for (const record of assignmentData.participants) {

        try {

            if (
                !record.id ||
                !record.salt ||
                !record.name ||
                !record.assignment
            ) {

                continue;

            }

            // Derive the participant's encryption key
            const salt = fromBase64(record.salt);

            const key = await deriveKey(
                password,
                salt,
                assignmentData.iterations
            );

            // Attempt to decrypt participant's own name
            const decryptedName = await decryptText(
                record.name,
                key,
                record.id,
                "name"
            );

            // Check whether this is the entered participant
            if (
                normalizeName(decryptedName) !==
                normalizedEnteredName
            ) {

                continue;

            }

            // Decrypt recipient
            const recipient = await decryptText(
                record.assignment,
                key,
                record.id,
                "assignment"
            );

            return recipient;

        } catch (error) {

            // Wrong password or a different participant record.
            // Continue checking the remaining records.

            if (
                error.name !== "OperationError" &&
                error.name !== "TypeError"
            ) {

                console.warn(
                    "Record could not be processed:",
                    error
                );

            }

        }

    }

    throw new Error(
        "Invalid credentials."
    );

}


// =========================================
// LOGIN
// =========================================

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    message.textContent = "";

    result.hidden = true;

    recipientName.textContent = "";

    const name = document
        .getElementById("name")
        .value;

    const password = document
        .getElementById("password")
        .value;


    if (!name.trim() || !password) {

        message.textContent =
            "Please enter your name and password.";

        return;

    }


    submitButton.disabled = true;

    submitButton.textContent =
        "Checking your assignment...";


    try {

        // Check Web Crypto support
        if (
            !window.crypto ||
            !window.crypto.subtle
        ) {

            throw new Error(
                "Web Crypto is unavailable. Open the page through HTTPS or localhost."
            );

        }


        // Validate embedded JSON
        validateAssignments();


        // Retrieve and decrypt assignment
        const recipient = await findAssignment(
            name,
            password
        );


        // Display result
        recipientName.textContent = recipient;

        result.hidden = false;

        message.textContent =
            "¡Tu amigo secreto ha sido revelado!";


        // Clear password after successful login
        document.getElementById("password").value = "";


        console.log(
            "Assignment successfully decrypted."
        );


    } catch (error) {

        console.error(
            "Assignment retrieval failed:",
            error
        );


        if (error.message === "Invalid credentials.") {

            message.textContent =
                "Incorrect name or password. Please try again.";

        } else {

            message.textContent =
                error.message ||
                "Something went wrong. Please try again.";

        }

    } finally {

        submitButton.disabled = false;

        submitButton.textContent =
            "Revelar mi amigo secreto 🎄";

    }

});


// =========================================
// INITIALIZATION
// =========================================

try {

    validateAssignments();

    message.textContent = "";

} catch (error) {

    console.error(
        "Initialization error:",
        error
    );

    message.textContent =
        error.message;

}
