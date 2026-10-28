(function () {
    function installChatSCommand() {
        try {
            if (!globalThis.ModAPI) {
                throw new Error(
                    "ModAPI is not available"
                );
            }

            const methodName =
                "nmce_EntityPlayerSP_sendChatMessage";

            const methods =
                ModAPI.hooks.methods;

            const originalSendChatMessage =
                methods[methodName];

            if (
                typeof originalSendChatMessage !==
                "function"
            ) {
                throw new Error(
                    "sendChatMessage method not found"
                );
            }

            if (
                globalThis.GavinChatSInstalled
            ) {
                console.log(
                    "Chat S handler is already installed"
                );
                return;
            }

            globalThis.GavinChatSInstalled =
                true;

            globalThis.GavinChatSRunning =
                false;

            methods[methodName] = function (
                player,
                message
            ) {
                try {
                    if (
                        !globalThis.GavinChatSRunning
                    ) {
                        const text =
                            ModAPI.util.unstr(
                                message
                            )
                            .trim()
                            .toLowerCase();
                        let gugu=text.split(",")[1];
                        if (text.split(",")[0] === "y") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/give @p "+gugu+" 10"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text=== "kt") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/gamerule keepInventory true"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "kf") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/gamerule keepInventory false"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "c") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/gamemode creative"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "s") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/gamemode survival"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "k") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/kill"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "es") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/enchant @p sharpness 5"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "g") {
                            let dddo=prompt("Enter item");
                            let dddo2=prompt("Enter number");
                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/give @p "+dddo+" "+dddo2
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "home") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/tp 44 63 126"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "village") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/tp 7 80 581"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "cave") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/tp -109 80 626"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text === "fo") {
                            console.log(
                                "Chat S detected"
                            );

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/tp 123 66 123"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text=== "niosqer") {
                            alert("I'm Niosqer,The Lord of The Monsters.");

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/kill @p"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text=== "kking") {
                            alert("ahhhhh!Wither,go and stop him!")

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/summon WitherBoss ~ ~ ~"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }else if (text=== "ng") {
                            alert("Negotiation succed!Monster won't attack you.")

                            globalThis.GavinChatSRunning =
                                true;

                            const replacement =
                                ModAPI.util.string(
                                    "/gamemode creative"
                                );

                            const result =
                                originalSendChatMessage(
                                    player,
                                    replacement
                                );

                            globalThis.GavinChatSRunning =
                                false;

                            return result;
                        }
                    }
                } catch (error) {
                    globalThis.GavinChatSRunning =
                        false;

                    console.error(
                        "Chat S execution failed:",
                        error
                    );
                }

                return originalSendChatMessage(
                    player,
                    message
                );
            };

            console.log(
                "Chat S handler installed successfully"
            );
        } catch (error) {
            console.error(
                "Failed to install Chat S handler:",
                error
            );
        }
    }

    setTimeout(function () {
        installChatSCommand();
    }, 0);
})();