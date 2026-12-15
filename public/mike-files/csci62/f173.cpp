#include "mainwindow.h"
#include "ui_mainwindow.h"

MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
{
    ui->setupUi(this);

    ui->winLabel->hide();//
    //ui->label->show(); //by default, it will show
    connect(ui->clickButton, &QPushButton::clicked,
            this, &MainWindow::click);//connect to the wigit, what should happen to the wigit that triger the action, just this, when clicked buttom is clicked use method click
}

MainWindow::~MainWindow()
{
    delete ui;
}

//
void MainWindow::click(){
    counter.add();

    ui->label->setText("Number of Clicks: " + QString::number(counter.getCount()));

    if(counter.getCount() >= 10){
        ui->clickButton->hide();
        ui->label->hide();
        ui->winLabel->show();
    }
}