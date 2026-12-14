# Download all BODA images from Google URLs
$images = @{
    "heroSoftServe.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrAWgvXKVhKF2w076Ra8IuM95rL9e_ScCiS_6rEngJT_9gJJA-Ra4qEcKq77r89kUE_GqozS_dVPeaufqYrHag9L01qMPEVJHNDRWpVowPv0s6NKEUziMDhIhc3-31tMJyWyLZRfPFoUBhuP38h59Qsqku_J0ItTQFpwzVRNSAbtMkq4HG5_GifTu1kxJqqo1kx2VHz07-UCkH7XRJB_MaV4W71H8i5-ylRr7lchrA6qMPuhibLnZQg-zw"
    "menuSoftServeDuo.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrC-UQTC9rfIowqNVZW2WqlkYuyx7jOHbFp56nWW4NDNd6jZ_Z54NNJSp-xvLjGtpyhPnkJKCYDoD458g6zS2l3d7NKGtK_sB7EQJ9p1wrky83AX2glfHg82EttxeN0bSVxKeR5pOMrloI6293JgjK4S3hPwLLRHTPjpcgO0kVZIRlypFqO4kCjJnnq24kb7f5aE9l2wRNL9Lil-Ua8LJwRe8gqN0cZen9L3Q_mfvryblL8ayk0OwyVxnPg3toQ"
    "caramelLatteBoba.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrCrMT0jcEZ0ccehaprS9FRQIP3qYNjkCMOfdvZiPU2pGz1AZZFfaM0Tw7GxU06LufZPOJG-3z78UhFUL2UXMgliNFG4Xdu7AZ5JIryyGipP_JOqf2NpdOdAsDMnfXWoSGtvSfrBR7pfe2R08UYsU3_sOKDwwskDFrhXVuPAFTSMNcmM6lqDXa1aVq7BO3ZM4jPTmndsIcT_Q7-Lv7lhrSIRg5mLH15ooiqCdSwBhRV_2zDd_RfJDN7cjf4"
    "taCreationMenu.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrDPfS-xQdFVcg5usXXWMleSqgQ58mwBVLasZbSrlJJu8fWp71-tCH8nBkDWE67_GMUX_N5gIG7hWVVTAR5c2e6dl-E5LpGHwi5G5kUylYGGydXsGyzhcLRN-RuCm1eBgTxnKPG3PYnHcz-iBWFkmU1pNfrrsJIzqcFeeZlocxaopWsKGzohpe-1SN5HlhUqJj59NWoPBUbByAGzQNKap3nL0NmnywQ3E_Swb73bunk3B4l03kSK-kVxues"
    "creationPistacheCup.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrAbTxshRfxqbKT0J5WhDhTlenuE8blk1CMTpjJIi7dImlHF5V9VjdnuRb-xY3Ju2uXNYPVK18F8TA_knW_Z1JSwoeK-8QwLLM9xDiWwrHRE96fWjQzw4R2GLeH4Vj2en3mNEAyqhV4AwvH48x8Ol2pRSt8nhQBa3ImVP2woQ4cgTVM1psf7eP9HbikwFcHfVgWGk3D_ogB6SwMc_FlYsU4jEQF1qzRk3EkPyAKQuV6T9aSyv6x9izj_Y3g25MuM"
    "brownSugarBoba.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrBGiolkdDwhJGATMfdVnVXW1mUzhMKCfs-BcRdlHIqNzJKItrZ5V1HfRgm4CPX-a_LRhsatPCEiYIXrCzomQnhtFxOknXh6ogmPQKNhYdRE40w65T8bI-H3ojnQA9ha77mL2b9UNMO9r4qusgMkBWTy8Mx3iUAEoh2PBjU6mOfIJRYK-q_OdNfg3urlq2McnRx_Cc17KsIutU3rFRU7ldfgjy7Iaf5EFt0KHSDdL7c-gBoYxENfEqVBRx0"
    "hibiscusBerryBoba.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrCnYe5f5DFnNChl8HMQJ0sWD-8fhsl5kMdGa92W1nIkH85tRaS7Soo1PG6zY1kpHJBNRDsQ_l_6dP-3N5lm7_EHiDy0byF2mkraABnMN5pGj9AXret4xTikJ2u5UMzAIbhLHEnkdVGi9f196KebOwmvgMhvWLxmVrEIQX4u0eGo1BhdlLh-aiiszNjr6Ag84f89LE3h53VnbFXRUzeSofplgylkaa7GLhuB-uTQoO-fqij-jxihW0PDKbA"
    "agrumesTheVertBoba.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrA42WPxciX2erMX6i-ch2tufcxfocZyooyQH4SrSnv13GCmF9W7XHneVSCAVDIvPKSybuncLDje7-KuXc4a5w_TsOiqGUPFcjThn26ODNXuhdQFC_dCyE3oQxL5JJSG4TFd8JXCxO97PEZTbDSt_8qhLBfB6nlY9-ep8LOdQg36Z2XbhPlMhmOrEmRrdWFFU7Enmzee36wTvbUEEdZowysvmvtIAIMBdQbwVZe_otuEd7NmOgMGXABmfqU"
    "shopPrepEssaouira.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrBy4CMtifbtlL0TtKjPh2Gcp3DrRZkxZQhEXu2FZmJ8Vrbz6DGuGuEDQoLUpMC64G7XKyKZNj_FatGEpc-l1qX4cE7O-rHwqwCNvhuGWsdBB9ymc8TpcOzoElgsgCpsN_dNF11lWwbO1fLGsnfA8OeoDDWQaDiiL3N0MKTNAXig-8ZTCJNh4vprx9MZ0gbfaEfBJ5meua5bXuKExk9fQG5dCgsf3vMLvOvNL4tIqJp9bZO5Mkq95ALAcDHJBbM"
    "storefrontEssaouira.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrC-wg0bfVR30lVFVQtVoBNWYb-f_vHr0XzDvcsch_zbMn0oeKkP38nC3CdRUCm6L6rCwfpJ5XMxcDYWeOL96-a2j00T5wTWCfNmhd7AKt4qp38gSiTuc3F6pnRPPcdnjPYN41XjkDSIxsUCFoeAR_vqQW1cLCSl6tm8xmcsfqwNlQo8OWEr6GdpOkQZbGQkWwslE6VoWV3IysjuAMVcY9o5v5WzGCsZkfC2Jp61cUZGm3GdPydwGz_je1o"
    "menuToppingsBar.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrAt970CfAcMNyB2itW8IscHRTxj7Jot-OCHrGoSXqjyF5sItv_-ozBXoeSQCZBZmuFyypvuUtCW-aabnO4RPtgPJfm-EEA9IhRb73JqhMNjzU0_IEzNBe3CR2oEPMjxGlXwJ_olEUHw7pdtuznla8JukiCeVKsGPo27v-Mjof4ffho_tpRoE0cjoG8VDmAGo2a7C6LrB8_qSBXe6Il60n7HtKCL16loSTGDs5dExxZoWl0ptmcyuyACgtIR"
    "essaouiraCoastalVibe.jpg" = "https://lh3.googleusercontent.com/aida/ALJJyrAliaF1ZZ6EUMrbAoPtNyASbFgnaZrVK4jE61CSmUO6G5HIEFCp4s7VUzSjzC9Kkw0SJ-_WaCRSWQPsF6pxrokJLVD2q70yo3C6VVMjQE731_PNNnw8FpVoPpAms9BZ39Qsk-ecDnI5taIWH1dnq3dkSu-0WpLrc5ufFybYlOWOVNCxCYkuCU-ZZ4WMO3-WLsKaJiilzVjL7hrvHX8C7vL-gzTA5GB5ycgIGq7ahtigt8Sw5poxE91V_jHVSvw_pZ0"
}

$outputDir = "public\images"

Write-Host "Downloading images to $outputDir..."
Write-Host ""

$success = 0
$failed = 0

foreach ($image in $images.GetEnumerator()) {
    $filename = $image.Key
    $url = $image.Value
    $outputPath = Join-Path $outputDir $filename
    
    try {
        Write-Host "Downloading $filename..." -NoNewline
        Invoke-WebRequest -Uri $url -OutFile $outputPath -UseBasicParsing
        Write-Host " Success" -ForegroundColor Green
        $success++
    }
    catch {
        Write-Host " Failed: $($_.Exception.Message)" -ForegroundColor Red
        $failed++
    }
}

Write-Host ""
Write-Host "Download complete: $success succeeded, $failed failed"
