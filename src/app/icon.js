import { ImageResponse } from "next/og";

export const size = {
    width: 64,
    height: 64,
};

export const contentType = "image/png";

const Icon = () => {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#6d28d9",
                    color: "#ffffff",
                    borderRadius: 16,
                    fontSize: 46,
                    fontWeight: 800,
                }}
            >
                O
            </div>
        ),
        {
            ...size,
        }
    );
};

export default Icon;