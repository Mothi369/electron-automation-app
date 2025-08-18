#!/bin/bash

# Git Configuration Helper Script
# Usage: ./git-config-helper.sh [work|personal]

set_work_config() {
    echo "Setting Git config for WORK account (webknot-dev)..."
    git config user.name "Mothi Chandra Rayal"
    git config user.email "mothi@webknot.in"
    echo "✅ Work config set:"
    echo "   Name: Mothi Chandra Rayal"
    echo "   Email: mothi@webknot.in"
    echo "   SSH Host: github-webknot"
}

set_personal_config() {
    echo "Setting Git config for PERSONAL account (Mothi369)..."
    git config user.name "Mothi369"
    git config user.email "mothichandrarayal@gmail.com"
    echo "✅ Personal config set:"
    echo "   Name: Mothi369"
    echo "   Email: mothichandrarayal@gmail.com"
    echo "   SSH Host: github-personal"
}

show_current_config() {
    echo "Current Git config:"
    echo "   Name: $(git config user.name)"
    echo "   Email: $(git config user.email)"
}

case "$1" in
    "work")
        set_work_config
        ;;
    "personal")
        set_personal_config
        ;;
    "status")
        show_current_config
        ;;
    *)
        echo "Usage: $0 [work|personal|status]"
        echo ""
        echo "Commands:"
        echo "  work     - Set Git config for work account (webknot-dev)"
        echo "  personal - Set Git config for personal account (Mothi369)"
        echo "  status   - Show current Git config"
        echo ""
        echo "Examples:"
        echo "  $0 work     # For work projects"
        echo "  $0 personal # For personal projects"
        ;;
esac
