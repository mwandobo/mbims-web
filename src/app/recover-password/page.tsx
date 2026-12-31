"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { postRequest } from "@/utils/api-calls.util"
import ToastComponent from "@/components/popup/toast"
import Swal from "sweetalert2"
import AuthSkeletonComponent from "@/components/auth-skeleton-component"
import TextFieldComponent from "@/components/inputs/text-field"
import { CheckCircle2 } from "lucide-react"

export default function RecoverPasswordPage() {
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState("")
    const router = useRouter()

    const handleChange = (event: any, from: string) => {
        if (from === "email") {
            setEmail(event.target.value)
        }
    }

    async function handleSubmit() {
        try {
            setLoading(true)

            if (!email) {
                throw "Email is required"
            }

            const response = await postRequest<any>("auth/recover-password", { email })

            if (response.status !== 200) {
                throw "Failed to send recover password request"
            }

            ToastComponent({
                text: "Password recovery request sent successfully. Please check your email.",
                duration: 3000,
            })

            router.push("/login")
        } catch (error: any) {
            const message =
                error?.response?.data?.message ?? error?.message ?? error

            Swal.fire({
                title: "Error Occurred!",
                text: message,
                icon: "error",
            })
        } finally {
            setLoading(false)
        }
    }

    async function handleNavigateToLogin() {
        try {
            router.push('/login')
        } catch (error) {
            console.error('Error storing data in localStorage:', error);
        }
    }

    return (
        <AuthSkeletonComponent
            loading={loading}
            title="Password Recovery"
            subtitle="Enter your Email to Recover your Password"
        >
            <>
                <TextFieldComponent
                    placeholder="email"
                    from="email"
                    label="Email"
                    value={email}
                    onChange={handleChange}
                    isError={false}
                    errorMessage=""
                    layout="column"
                />

                <div className="flex flex-col items-end gap-2 mb-6 text-foreground">
                    <button
                        className="text-xs text-muted hover:text-primary hover:underline py-2"
                        onClick={handleNavigateToLogin}
                    >
                        Go Back to Login?
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex w-full border justify-center border-button-border p-2 rounded-2xl shadow-lg items-center
                           bg-button-bg hover:bg-button-hover-bg text-button-text gap-3"
                    >
                        Recover Password <CheckCircle2 size={18} />
                    </button>
                </div>
            </>
        </AuthSkeletonComponent>
    )
}