pipeline {
    agent any
    environment {
        SCANNER_HOME = tool 'sonar-scanner'
    }
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Sonar Scan') {
            steps {
                withSonarQubeEnv('sonarqube') {
                    sh '$SCANNER_HOME/bin/sonar-scanner'
                }
            }
        }
        stage('Build') {
            steps {
                sh 'docker build -t localhost:8083/capstone/my-backend ./backend'
                sh 'docker build -t localhost:8083/capstone/my-frontend ./frontend'
            }
        }
        stage('Push to Harbor') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'harbor-creds', usernameVariable: 'U', passwordVariable: 'P')]) {
                    sh 'docker login localhost:8083 -u $U -p $P'
                    sh 'docker push localhost:8083/capstone/my-backend'
                    sh 'docker push localhost:8083/capstone/my-frontend'
                }
            }
        }
        stage('Deploy') {
            steps { sh 'docker-compose -p devops-capstone up -d --build' }
        }
    }
}
