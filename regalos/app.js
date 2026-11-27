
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
  "version": 3,
  "iterations": 200000,
  "participants": [
    {
      "id": "cddb41f54596aee59d683714",
      "salt": "DsOQnLHoTgU7MevmyuIIbQ==",
      "name": {
        "iv": "8I/qfPk3ceHUUmf3",
        "ciphertext": "MbIs0MT3nK0cfxEZUxiseTLVt22KZw=="
      },
      "assignment": {
        "iv": "BU2PSnmnIWY2+ziE",
        "ciphertext": "78f6UyMt65M9MXIzs8lfJUgrmjszUpY="
      }
    },
    {
      "id": "79bd7311ab5f08fb4555ba2b",
      "salt": "7Ojbhs0W1vijq2GahILtUw==",
      "name": {
        "iv": "QpZFoLz/SLMkaWPi",
        "ciphertext": "t1S8hpX4nyUyeKVsoK5rtYwxSU4eeFg="
      },
      "assignment": {
        "iv": "w4jwI3+2lxnSqVx5",
        "ciphertext": "i7shrso/3qkRKUzN5R8Zu5Y04yE+Zw=="
      }
    },
    {
      "id": "e724cb78098bc4f92e35fe43",
      "salt": "amkSEiarp6OFPXUhQjbvaw==",
      "name": {
        "iv": "I/ca5sblhSf9NpUp",
        "ciphertext": "MWmQWc09axaaUqdg+vWb4xS7t/tVaQ=="
      },
      "assignment": {
        "iv": "21+BwY+yjMRdWM3q",
        "ciphertext": "a+l/zlCSNinM8UcNK21J2RJUes7tng=="
      }
    },
    {
      "id": "ed4f9b9649d7fdb6c3602e0c",
      "salt": "xqkp5Hb67xqKeq+6fyIB9w==",
      "name": {
        "iv": "R5XYLwVZByWfzgJ0",
        "ciphertext": "3dhIuAt8n9UDbRk2xA3Y0kPj1XNA8g=="
      },
      "assignment": {
        "iv": "vXHzE8yh/93XLwP4",
        "ciphertext": "kdmsHx/E0zx8RiQvUxfQ5jN51Y+Z"
      }
    },
    {
      "id": "ed52c866fec169cc95927823",
      "salt": "N025QmqFzjdjmiwljGSJeg==",
      "name": {
        "iv": "4c6ENCr2P6kd7gZw",
        "ciphertext": "KOXUGjyzuY8AJXBV5F5BdCEikAeM"
      },
      "assignment": {
        "iv": "7p28bzXu8b3UvpHO",
        "ciphertext": "6DZSbt3y6RJG97syJGPLFM91a0UaQy0="
      }
    },
    {
      "id": "5a3b243a1da8cd06c4c09d4f",
      "salt": "XJNncTIANHWNCvRj5XiMEw==",
      "name": {
        "iv": "gXrYSV0XoltKeFSA",
        "ciphertext": "RrWyz1zOCXvx+qLv/DpQAqqWVSNGy9Y="
      },
      "assignment": {
        "iv": "xfJ+V2A0cU3x4PVq",
        "ciphertext": "NZN/SpWMvL9LWp53ckY7mFH8nm7r"
      }
    },
    {
      "id": "a51964adb6fbf3f561cbc4c0",
      "salt": "s7vPZheZT/g3WZXQTrM1iA==",
      "name": {
        "iv": "b3VbRkWPY5fkaBBp",
        "ciphertext": "bh60aJrGv2W6eqJXPsAMhZ9ugLF9"
      },
      "assignment": {
        "iv": "VSGMGmZDhkOuwQUo",
        "ciphertext": "K8MztVXTsuOvoqXBRJgSO8EV/RL8HXE="
      }
    },
    {
      "id": "6cf7a89383570a226e07e4ae",
      "salt": "VxJGjrMooM5EtPjk6Zx8yQ==",
      "name": {
        "iv": "C9VjA8vsebuXePRq",
        "ciphertext": "L/n916weCy/iC2ffx0jS1xSnX7JlRfI="
      },
      "assignment": {
        "iv": "9uhQUfFmOSJrgS/P",
        "ciphertext": "Lv8cPN1YC4z01emzra2Tn5SqsXw7"
      }
    },
    {
      "id": "9619bcf8125259136ede6d8c",
      "salt": "J9/h7IQt2SDp/gCBrZ2bmA==",
      "name": {
        "iv": "3A1Z8hizq8/lDv8m",
        "ciphertext": "MrMfakip9C48g4aKsd2/GMaIhxWv"
      },
      "assignment": {
        "iv": "TQwEPUGYS0Ll0Lq3",
        "ciphertext": "QkPWzosE1hTs38SgdNQFNMME7w=="
      }
    },
    {
      "id": "01cb5fde68b636bb1d5f77c1",
      "salt": "7d3OzQTx/MHF2632mRA9eA==",
      "name": {
        "iv": "myJ5lAJJyQfkeIY9",
        "ciphertext": "GosbLFUnRKgESeF2viuYHKuL6w=="
      },
      "assignment": {
        "iv": "Uj5KdWrwxFg1jK+x",
        "ciphertext": "4O5t6eOeuZ38WPaexOaNA3G3t1eJNQ=="
      }
    },
    {
      "id": "1a271b9479f93a8e1473f981",
      "salt": "q3WVCM7Uw7JY3T1G8thNvw==",
      "name": {
        "iv": "MfXFICpsF3obM8+F",
        "ciphertext": "8yyCPWklm28dXC7wVaDRvCur7kxnJg=="
      },
      "assignment": {
        "iv": "Z1ZsQtyFrl4V4jGi",
        "ciphertext": "j/yZnRCuR8+6U+qHlgI2dFRLvVRqpzti"
      }
    },
    {
      "id": "3a4edbd25b17cbeec1f51adf",
      "salt": "qIravpsH88GSEoHvAphECw==",
      "name": {
        "iv": "s9zKpDkMGYu+FM2i",
        "ciphertext": "PD+F6BqraSC8ZbVo+7BjcmU1jyIDCPdo"
      },
      "assignment": {
        "iv": "EOZsmxAzwbGahPWn",
        "ciphertext": "+z3Xk2FZrU+uGxmIHp49RWiWcDNVc2A="
      }
    },
    {
      "id": "929f34b56ef5cf7c50092031",
      "salt": "LM2oS1rufkWxJKPmTBJdvA==",
      "name": {
        "iv": "ZBSdSspv9wxUNwrW",
        "ciphertext": "VH4kKPtgbsFCWoASThXzMz73YkT9kBg="
      },
      "assignment": {
        "iv": "p16jtUGlKeXkFTVM",
        "ciphertext": "0hbA5I5OJDdjdDcUA96Wh/xthsVNVg=="
      }
    },
    {
      "id": "0a1c1542323ad95bd730fa27",
      "salt": "sebJfRYJHtI+vII0hYQAeA==",
      "name": {
        "iv": "PC6+mtelltI3vfsw",
        "ciphertext": "pQSxK2M0VcSYOMqgs9PpBWbuXzpE/A=="
      },
      "assignment": {
        "iv": "dQzrp7LiaGG3ilaF",
        "ciphertext": "heCnp3790mG4HXv6skvE09FUwimt"
      }
    },
    {
      "id": "f974a6b3c4f41105e05c7ebe",
      "salt": "MAo1eeRej5KyMAX+hTqRhQ==",
      "name": {
        "iv": "zAVhjoydskB0ry1X",
        "ciphertext": "hf5aWfkKNxMJstAoSyB8wydlbMB+"
      },
      "assignment": {
        "iv": "LrzNBmDlG+ExgxzW",
        "ciphertext": "OIPJbFf/eIZI4uiYdCbFp22D9Iemm1Q="
      }
    },
    {
      "id": "36d1f8d0f82330dcf183dde9",
      "salt": "hjHwi9fmrg5sHXQtFxcGvA==",
      "name": {
        "iv": "5Ohw0g+bZ/QG807r",
        "ciphertext": "of2c2LLVyXMDlRYaCEaWevbXBTamteI="
      },
      "assignment": {
        "iv": "iQq+UJVUchBWHGVI",
        "ciphertext": "0HXpAGQIL0u0LkMgdWbLghEXAw=="
      }
    },
    {
      "id": "c9530621426c6bbe40c0a491",
      "salt": "tVUZMYuNS7iaLnkmebHV2Q==",
      "name": {
        "iv": "FHyKlHLbRSxoE6h3",
        "ciphertext": "0zXUhG+skiDFI5yuyQrBkCaDWw=="
      },
      "assignment": {
        "iv": "ckMeEOsC3DIJKnI1",
        "ciphertext": "DmRhnB7sSmkkWqiCCO/7KBjAEpQhdb4AGw=="
      }
    },
    {
      "id": "c06296bffe62cfb6f59b71ab",
      "salt": "M7PfACI2QExqLogE5rPi0Q==",
      "name": {
        "iv": "YiUnQqYN4nIGbbi0",
        "ciphertext": "esoRmWTrJubnvfM4JP+j4x+cVoiSJf3jwQ=="
      },
      "assignment": {
        "iv": "MGEdPFr+y0h+9yZg",
        "ciphertext": "Rv7ka5qiw9LohpTILPC+yu7XmEA="
      }
    },
    {
      "id": "70b4486df004a291425f07d6",
      "salt": "qHflspiP2MtBin2/55rQGQ==",
      "name": {
        "iv": "db0CrjwEaW+dtYIv",
        "ciphertext": "E+rHjCAh9TKIx2m4EI827lqif0c="
      },
      "assignment": {
        "iv": "x29rJ/ICw+wQL5Ah",
        "ciphertext": "bQJmPJw4ho418USwSmu8RufzcB8="
      }
    },
    {
      "id": "6a0124158bfb4ac92e015df4",
      "salt": "6UKszcWzerxO7+MoFtADkQ==",
      "name": {
        "iv": "cNlwEGnIIb+7Mgbd",
        "ciphertext": "I+cS436Jvr4aVh/7KHWOriP+aFc="
      },
      "assignment": {
        "iv": "4lrXGyXsakyXdsmd",
        "ciphertext": "gZ9w0VimpaydVZ7qwaPJEwsoC8Q="
      }
    },
    {
      "id": "7f6eb71d2fb845a5d93177e4",
      "salt": "82gV30ydmUtq89q1bbygtQ==",
      "name": {
        "iv": "cZ0eaaMeymdVW7he",
        "ciphertext": "X3j/dFTfXwEnjQ3FkeXeW43V0cA="
      },
      "assignment": {
        "iv": "7K8sBiazJhLoHS16",
        "ciphertext": "hMpCUem2ErSUIDJAcn/W/9kX03Mb4A=="
      }
    },
    {
      "id": "40667e98051e6b360d74d6c5",
      "salt": "NPL8CN4ahCx/xKETVj/rDw==",
      "name": {
        "iv": "yV1Vc6VBO5m/Wr7m",
        "ciphertext": "cNfCZEzs4HXY2I6w9CP/xP9DWrdpOg=="
      },
      "assignment": {
        "iv": "LKIBc2CbAhBjktQJ",
        "ciphertext": "CYPQ+wmyvDPLspq0FlrosTP6Jh96yw=="
      }
    },
    {
      "id": "427ea66e14166c12ee1bce9e",
      "salt": "Hoghf63GkO4kaluL1S7XVg==",
      "name": {
        "iv": "i4SG0wCQ+zihuaVt",
        "ciphertext": "791rXtiOayOaa/ru6E5r6Q9XFBPRKw=="
      },
      "assignment": {
        "iv": "zCVl94y64QRUpdmD",
        "ciphertext": "rVIjqQpG2F8wB02b9/1kr+a/WAU4PfT3vQ=="
      }
    },
    {
      "id": "26a553da3adf1f9f60a993d3",
      "salt": "ltLEMDVOHKCIzClhaUmrGA==",
      "name": {
        "iv": "svAZGdyPEIUvQSOW",
        "ciphertext": "Qlfl0CQQlqHeRJSsdKBBlDV+vJeytrvbAQ=="
      },
      "assignment": {
        "iv": "gfMGAvYqMbhMf5Be",
        "ciphertext": "Zx8CQxvMIFHdvdkcokgJeB5zod/9IQ=="
      }
    },
    {
      "id": "e773741fa4d46c788bf6bbf2",
      "salt": "M5gOlpRW42YLeD8H256hog==",
      "name": {
        "iv": "FY2HPlwudQXXyFPr",
        "ciphertext": "C1sO2JPDk2ignFU+AEZw7QCiqjSABQ=="
      },
      "assignment": {
        "iv": "uFAXNyf7pZGrP4UX",
        "ciphertext": "6Q5ev6YSeuPvrvcMrDwFZ14LBkYaqw=="
      }
    }
  ]
};``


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
