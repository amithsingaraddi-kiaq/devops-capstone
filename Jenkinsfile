pipeline {
 agent any
 stages {
  stage ('checkout') {
   steps { checkout scm }
  }
  stage ('build backend') {
   steps {sh 'docker build -t my-backend ./backend'}
  }
  stage ('build frontend') {
   steps {sh 'docker build -t my-frontend ./frontend'}
  }
 }
}  
